param([switch]$BusinessApproved)

if (-not $BusinessApproved) {
  throw 'Business approval is required before staging corporate PDFs for public download.'
}

$repoRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$source = Join-Path $repoRoot 'deliverables/corporate'
$target = Join-Path $repoRoot 'public/corporate'
$names = @(
  'Futurix-Group-Corporate-Profile.pdf',
  'Futurix-Group-Service-Catalog.pdf',
  'Futurix-Group-Partnership-Deck.pdf'
)

foreach ($name in $names) {
  $path = Join-Path $source $name
  if (-not (Test-Path -LiteralPath $path -PathType Leaf)) { throw "Missing approved document: $name" }
  $stream = [System.IO.File]::OpenRead($path)
  try {
    $header = New-Object byte[] 4
    [void]$stream.Read($header, 0, 4)
    if ([System.Text.Encoding]::ASCII.GetString($header) -ne '%PDF') { throw "Invalid PDF: $name" }
  } finally { $stream.Dispose() }
}

New-Item -ItemType Directory -Force -Path $target | Out-Null
foreach ($name in $names) { Copy-Item -LiteralPath (Join-Path $source $name) -Destination (Join-Path $target $name) -Force }
Write-Output "Staged $($names.Count) approved PDF files. Build with NEXT_PUBLIC_CONTENT_APPROVED=true only after the remaining release checks."
