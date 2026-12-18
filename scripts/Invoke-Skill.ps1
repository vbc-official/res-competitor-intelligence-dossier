<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-competitor-intelligence-dossier.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-competitor-intelligence-dossier'
)

$ErrorActionPreference = 'Stop'
$SkillId = '458'
$SkillSlug = 'res-competitor-intelligence-dossier'
$RepoUrl = 'https://github.com/vbc-official/res-competitor-intelligence-dossier.git'

$RequiredInputs = @(
    @{ Field = 'Focal Company & Product'; Detail = 'Your product, target ICP, pricing model, and core differentiators.' },
    @{ Field = 'Competitor Set'; Detail = '3-7 direct, indirect, or substitute competitors to profile.' },
    @{ Field = 'Decision Context'; Detail = 'Intended use: product roadmap, sales enablement, pricing strategy, or board review.' },
    @{ Field = 'Key Comparison Dimensions'; Detail = 'Priority axes such as pricing, deployment speed, enterprise security, or ecosystem.' }
)
$Checklist = @(
    'Ethical public-source dossier per priority competitor.',
    '2x2 strategic positioning map with white-space commentary.',
    'Sales and product battlecards with verified strengths, weaknesses, and landmine questions.',
    'Ongoing competitive signal monitoring checklist.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Ethical Competitive Intelligence Gathering and Strategic Positioning Maps'
            Category = 'Research, Learning & Critical Thinking'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
