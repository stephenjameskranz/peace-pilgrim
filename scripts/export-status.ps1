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

$out = [ordered]@{
  note  = 'Figures as reported in newspaper clippings (see data/status_obs.csv). Read so far: 1952-1960.'
  miles = @($miles | Sort-Object { $_.d })
  shoes = @($shoes | Sort-Object { $_.d })
}
[IO.File]::WriteAllText("$root\peace-pilgrim-status.json", (ConvertTo-Json $out -Depth 5 -Compress), (New-Object Text.UTF8Encoding $false))
"status: $($out.miles.Count) mileage and $($out.shoes.Count) shoe reports -> peace-pilgrim-status.json"
