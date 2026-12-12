# Writes peace-pilgrim-status.json: her reported mileage and shoe counts over time, for the map popups.
# Source: data\status_obs.csv (one row per figure read from a clipping). Figures marked doubtful are left out.
param($root = (Split-Path $PSScriptRoot -Parent))
$src = @{}
Import-Csv "$root\peace-pilgrim-sources.csv" | ForEach-Object { $src[$_.id] = $_ }
$obs = Import-Csv "$root\data\status_obs.csv" | Where-Object { $_.qualifier -notmatch 'doubtful' }

function New-Ref($o) {
  $s = $src[$o.source_id]
  [ordered]@{ d = $o.obs_date; est = ($o.date_basis -match 'Estimated'); src = $o.source_id; place = $o.place; url = $(if ($s) { $s.source_url } else { '' }) }
}

$miles = foreach ($o in $obs | Where-Object { $_.metric -eq 'miles_total' }) {
  $m = [regex]::Match(($o.value -replace ',', ''), '\d+'); $num = $m.Value
  if (-not $num) { continue }
  $r = New-Ref $o
  $r.v = [int]$num
  $r.plus = ($o.value -match '\+' -or $o.qualifier -match 'more than')
  $r.approx = ($o.qualifier -match 'derived|almost|nearly|approx' -or $o.value -match 'almost|nearly')
  $r
}

$shoes = foreach ($o in $obs | Where-Object { $_.metric -in 'shoes_worn_out', 'shoes_current_pair' }) {
  $num = ($o.value -replace '[^\d]', '')
  if (-not $num) { continue }
  $r = New-Ref $o
  $n = [int]$num
  if ($o.metric -eq 'shoes_worn_out') { $r.worn = $n; $r.text = "$n pair$(if ($n -ne 1) {'s'}) worn out" }
  else {
    $suffix = switch -regex ($n) { '1[1-3]$' { 'th' } '1$' { 'st' } '2$' { 'nd' } '3$' { 'rd' } default { 'th' } }
    $r.worn = $n - 1; $r.text = "on her $n$suffix pair"
  }
  $r
}

# ---- ages: how old reporters judged her, and what she or the papers said (she was born July 18, 1908) ----
function Get-AgeRange([string]$v) {
  $s = $v.ToLower() -replace 'fifties', '50s' -replace 'sixties', '60s' -replace 'forties', '40s' -replace 'thirties', '30s' -replace '\(.*\)', ''
  $open = $s -match 'at least|or more|plus|\+'
  $n = @([regex]::Matches($s, '\d+') | ForEach-Object { [int]$_.Value })
  if (-not $n.Count) { return $null }
  if ($s -match '(\d+)s') {
    $d = [int]$Matches[1]
    if ($s -match 'middle or late') { return @(($d + 4), ($d + 9), $false) }
    if ($s -match 'early') { return @($d, ($d + 3), $false) }
    if ($s -match 'mid') { return @(($d + 4), ($d + 6), $false) }
    if ($s -match 'late') { return @(($d + 7), ($d + 9), $false) }
    return @($d, ($d + 9), $false)
  }
  if ($n.Count -ge 2) { return @($n[0], $n[1], $open) }
  return @($n[0], $n[0], $open)
}
$ages = foreach ($o in $obs | Where-Object { $_.metric -in 'age_judged', 'age_stated', 'age_reported' }) {
  $rg = Get-AgeRange $o.value
  if (-not $rg) { continue }
  $r = New-Ref $o
  $r.lo = $rg[0]; $r.hi = $rg[1]; $r.open = $rg[2]; $r.text = $o.value
  $r.kind = $(if ($o.metric -eq 'age_judged' -and $o.qualifier -match 'estimate') { 'guess' } else { 'stated' })
  $r.note = $o.context
  $r
}

# ---- pace: miles per day as she described it ----
$pace = foreach ($o in $obs | Where-Object { $_.metric -in 'miles_per_day', 'miles_per_day_max' }) {
  $n = @([regex]::Matches($o.value, '\d+') | ForEach-Object { [int]$_.Value })
  if (-not $n.Count) { continue }
  $r = New-Ref $o
  if ($o.metric -eq 'miles_per_day_max') { $r.typ = $null; $r.max = $n[0] }
  else {
    $r.typ = $n[0]
    $r.max = $(if ($n.Count -ge 2) { $n[1] } else { $null })
    if ($o.qualifier -match 'max' ) { $r.max = $n[0]; $r.typ = $null }
  }
  $r.text = $o.value; $r.note = $o.context
  $r
}

# ---- nights: documented nights by kind (data/nights.csv), plus her own "share of nights in a bed" statements ----
$nights = foreach ($n in Import-Csv "$root\data\nights.csv") {
  $s = $src[$n.source_id]
  [ordered]@{ d = $n.date; place = $n.place; kind = $n.kind; text = $n.text; src = $n.source_id; url = $(if ($s) { $s.source_url } else { '' }) }
}
$bedShare = foreach ($o in $obs | Where-Object { $_.metric -eq 'nights_with_bed_share' }) { $r = New-Ref $o; $r.text = $o.value; $r }

$out = [ordered]@{
  note  = 'Figures as reported in newspaper clippings (see data/status_obs.csv and data/nights.csv).'
  miles = @($miles | Sort-Object { $_.d })
  shoes = @($shoes | Sort-Object { $_.d })
  ages  = @($ages | Sort-Object { $_.d })
  pace  = @($pace | Sort-Object { $_.d })
  nights = @($nights | Sort-Object { $_.d })
  bedShare = @($bedShare | Sort-Object { $_.d })
}
[IO.File]::WriteAllText("$root\peace-pilgrim-status.json", (ConvertTo-Json $out -Depth 5 -Compress), (New-Object Text.UTF8Encoding $false))
"status: $($out.miles.Count) mileage and $($out.shoes.Count) shoe reports -> peace-pilgrim-status.json"
