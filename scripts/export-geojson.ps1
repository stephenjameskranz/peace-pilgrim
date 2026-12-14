# Writes peace-pilgrim-events.geojson (one point per geocoded event) for the web map.
# Each feature carries its event fields plus a "sources" list (id, date, headline, publication, place, url, type = record_type).
param($root = (Split-Path $PSScriptRoot -Parent))
$src = @{}
Import-Csv "$root\peace-pilgrim-sources.csv" | ForEach-Object { $src[$_.id] = $_ }
$ev = Import-Csv "$root\peace-pilgrim-location-events.csv" | Where-Object { $_.lat -and $_.lon }
$features = foreach ($e in $ev) {
  $props = [ordered]@{}
  foreach ($p in $e.PSObject.Properties) { if ($p.Name -notin 'lat', 'lon') { $props[$p.Name] = $p.Value } }
  $props['sources'] = @(
    foreach ($id in ($e.source_ids -split ';' | Where-Object { $_ } | ForEach-Object { $_.Trim().PadLeft(3, '0') })) {
      $s = $src[$id]
      if ($s) {
        $place = (@($s.city, $s.state_province) | Where-Object { $_ }) -join ' '
        [ordered]@{ id = $id; date = $s.date; headline = $s.headline; publication = $s.publication; place = $place; url = $s.source_url; type = $s.record_type }
      } else { [ordered]@{ id = $id } }
    }
  )
  [ordered]@{ type = 'Feature'; geometry = [ordered]@{ type = 'Point'; coordinates = @([double]$e.lon, [double]$e.lat) }; properties = $props }
}
$fc = [ordered]@{ type = 'FeatureCollection'; features = @($features) }
[IO.File]::WriteAllText("$root\peace-pilgrim-events.geojson", (ConvertTo-Json $fc -Depth 8 -Compress), (New-Object Text.UTF8Encoding $false))
"$(@($features).Count) features -> peace-pilgrim-events.geojson"
