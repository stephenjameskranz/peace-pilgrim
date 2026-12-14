# Flags events worth verifying: spikes (out-and-back), walking-speed outliers, and clashing dates.
# Uses the same points as the map path: dated to within 45 days, at a named town or site.
# Usage: scripts\review.ps1 [-root <project folder>]   Writes docs\data-review-flags.csv
param($root = (Split-Path $PSScriptRoot -Parent))

$WALK_KM_DAY = 45     # ~28 miles/day; faster implies a ride or a wrong date/place
$SPIKE_KM    = 60     # an out-and-back must reach at least this far
$CLASH_KM    = 80     # overlapping dates at places this far apart

function Get-Km($a, $b) {
  $r = 6371; $toR = [math]::PI / 180
  $dLat = ($b.lat - $a.lat) * $toR; $dLon = ($b.lon - $a.lon) * $toR
  $h = [math]::Sin($dLat/2) * [math]::Sin($dLat/2) + [math]::Cos($a.lat*$toR) * [math]::Cos($b.lat*$toR) * [math]::Sin($dLon/2) * [math]::Sin($dLon/2)
  2 * $r * [math]::Asin([math]::Sqrt($h))
}

$ev = Import-Csv "$root\peace-pilgrim-location-events.csv" | Where-Object { $_.lat -and $_.geo_level -notin 'state','region' } | ForEach-Object {
  $s = [datetime]$_.date_start; $e = if ($_.date_end) { [datetime]$_.date_end } else { $s }
  if (($e - $s).TotalDays -le 45) {
    [pscustomobject]@{ id = $_.event_id; s = $s; e = $e; mid = $s.AddDays(($e - $s).TotalDays / 2)
      lat = [double]$_.lat; lon = [double]$_.lon; place = (@($_.city, $_.state_province) | ? { $_ }) -join ', '
      cert = $_.certainty; src = $_.source_ids; basis = $_.date_basis }
  }
} | Sort-Object mid, id

$flags = New-Object System.Collections.Generic.List[object]
function Add-Flag($kind, $events, $detail, $km, $days) {
  $flags.Add([pscustomobject][ordered]@{
    kind = $kind
    dates = ($events | % { $_.s.ToString('yyyy-MM-dd') + $(if ($_.e -ne $_.s) { '..' + $_.e.ToString('MM-dd') } else { '' }) }) -join ' | '
    places = ($events | % { $_.place }) -join ' > '
    certainty = ($events | % { $_.cert }) -join ' | '
    event_ids = ($events | % { $_.id }) -join ' '
    source_ids = ($events | % { $_.src }) -join ' | '
    km = [math]::Round($km); days = [math]::Round($days, 1); detail = $detail
  })
}

# collapse consecutive events at the same point
$pts = @(); foreach ($p in $ev) { if ($pts.Count -and $pts[-1].lat -eq $p.lat -and $pts[-1].lon -eq $p.lon) { continue }; $pts += $p }

for ($i = 1; $i -lt $pts.Count; $i++) {
  $a = $pts[$i-1]; $b = $pts[$i]
  $km = Get-Km $a $b; $d = ($b.mid - $a.mid).TotalDays
  if ($d -le 120 -and $km -gt 100) {
    # most generous timing the windows allow: from the start of the first to the end of the second
    $most = [math]::Max(($b.e - $a.s).TotalDays, 1)
    $rate = $km / $most
    if ($rate -gt $WALK_KM_DAY) {
      Add-Flag 'too fast to walk' @($a, $b) ("{0:N0} km in at most {1:N0} days ({2:N0} km/day)" -f $km, $most, $rate) $km $most
    }
  }
  if ($i -lt $pts.Count - 1) {
    $c = $pts[$i+1]
    $ab = $km; $bc = Get-Km $b $c; $ac = Get-Km $a $c
    $span = ($c.mid - $a.mid).TotalDays
    if ($span -le 120 -and $ab -gt $SPIKE_KM -and $bc -gt $SPIKE_KM -and $ac -lt 0.5 * [math]::Min($ab, $bc)) {
      $orderSure = ($a.e -le $b.s) -and ($b.e -le $c.s)
      $why = "goes {0:N0} km out to the middle place and {1:N0} km back; ends {2:N0} km from the start" -f $ab, $bc, $ac
      if (-not $orderSure) { $why += '; date windows overlap, so the order is a guess' }
      Add-Flag 'doubles back' @($a, $b, $c) $why ($ab + $bc) $span
    }
  }
}

# date windows that overlap at places far apart (each pair once)
for ($i = 0; $i -lt $ev.Count; $i++) {
  for ($j = $i + 1; $j -lt $ev.Count; $j++) {
    $a = $ev[$i]; $b = $ev[$j]
    if ($b.s -gt $a.e.AddDays(0)) { if (($b.mid - $a.mid).TotalDays -gt 60) { break } else { continue } }
    if (($a.e - $a.s).TotalDays -gt 3 -or ($b.e - $b.s).TotalDays -gt 3) { continue }  # only tight windows clash
    $km = Get-Km $a $b
    if ($km -gt $CLASH_KM) { Add-Flag 'date clash' @($a, $b) 'tight date windows overlap at places far apart' $km 0 }
  }
}

$flags | Export-Csv -NoTypeInformation -Encoding UTF8 "$root\docs\data-review-flags.csv"
"points: $($pts.Count); flags: $($flags.Count)"
$flags | Group-Object kind | % { "  $($_.Name): $($_.Count)" }
