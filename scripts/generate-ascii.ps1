Add-Type -AssemblyName System.Drawing

function Convert-ImageToAscii {
    param(
        [string]$Path,
        [int]$TargetWidth,
        [double]$CropXStart = 0.0,
        [double]$CropXEnd = 1.0,
        [double]$CropYStart = 0.0,
        [double]$CropYEnd = 1.0,
        [bool]$WhiteBgToSpace = $false,
        [double]$BlackFloor = 0.06
    )

    $src = [System.Drawing.Bitmap]::FromFile($Path)
    $sx = [int]($src.Width * $CropXStart)
    $sy = [int]($src.Height * $CropYStart)
    $sw = [int]($src.Width * ($CropXEnd - $CropXStart))
    $sh = [int]($src.Height * ($CropYEnd - $CropYStart))

    $targetHeight = [int]([Math]::Round($TargetWidth * ($sh / $sw) * 0.48))

    $cropped = New-Object System.Drawing.Bitmap($TargetWidth, $targetHeight)
    $g = [System.Drawing.Graphics]::FromImage($cropped)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, $TargetWidth, $targetHeight)), (New-Object System.Drawing.Rectangle($sx, $sy, $sw, $sh)), [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    $src.Dispose()

    $ramp = " .,:;i1tfLCG08@"
    $lines = New-Object System.Collections.Generic.List[string]

    for ($y = 0; $y -lt $targetHeight; $y++) {
        $sb = New-Object System.Text.StringBuilder
        for ($x = 0; $x -lt $TargetWidth; $x++) {
            $px = $cropped.GetPixel($x, $y)
            $lum = (0.299 * $px.R + 0.587 * $px.G + 0.114 * $px.B) / 255.0
            if ($WhiteBgToSpace) {
                $val = 1.0 - $lum
                if ($val -lt $BlackFloor) { $val = 0.0 }
                else { $val = [Math]::Pow(($val - $BlackFloor) / (1.0 - $BlackFloor), 0.9) }
            } else {
                if ($lum -lt $BlackFloor) { $val = 0.0 }
                else { $val = [Math]::Pow(($lum - $BlackFloor) / (1.0 - $BlackFloor), 0.85) }
            }
            $idx = [int][Math]::Floor($val * ($ramp.Length - 1))
            if ($idx -lt 0) { $idx = 0 }
            if ($idx -ge $ramp.Length) { $idx = $ramp.Length - 1 }
            [void]$sb.Append($ramp[$idx])
        }
        $lines.Add($sb.ToString())
    }

    $cropped.Dispose()
    return ($lines -join "`n")
}

$studioAscii = Convert-ImageToAscii -Path "subject\professional.jpeg" -TargetWidth 52 -CropXStart 0.05 -CropXEnd 0.95 -CropYStart 0.02 -CropYEnd 0.98 -WhiteBgToSpace $true -BlackFloor 0.08
$hoodieAscii = Convert-ImageToAscii -Path "subject\inhuddie.png" -TargetWidth 54 -CropXStart 0.36 -CropXEnd 0.77 -CropYStart 0.02 -CropYEnd 0.95 -WhiteBgToSpace $false -BlackFloor 0.24
$standingAscii = Convert-ImageToAscii -Path "subject\standinup.png" -TargetWidth 44 -CropXStart 0.25 -CropXEnd 0.75 -CropYStart 0.03 -CropYEnd 0.97 -WhiteBgToSpace $true -BlackFloor 0.10

$tsContent = @"
// Auto-generated from ./subject/ portraits by scripts/generate-ascii.ps1
export const ASCII_PORTRAITS = {
  studio: $(ConvertTo-Json $studioAscii),
  hoodie: $(ConvertTo-Json $hoodieAscii),
  standing: $(ConvertTo-Json $standingAscii),
} as const;

export type AsciiPose = keyof typeof ASCII_PORTRAITS;
"@

[System.IO.File]::WriteAllText((Join-Path (Get-Location) "src\data\asciiPortrait.ts"), $tsContent, [System.Text.UTF8Encoding]::new($false))
Write-Host "Regenerated src/data/asciiPortrait.ts successfully."
