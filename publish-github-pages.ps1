param(
  [Parameter(Mandatory = $true)]
  [string]$RepoName,

  [ValidateSet("public", "private")]
  [string]$Visibility = "public"
)

$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

function Assert-Command {
  param([string]$Name)
  if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
    throw "Command '$Name' was not found."
  }
}

Assert-Command "git"
Assert-Command "gh"

try {
  gh auth status | Out-Null
}
catch {
  throw "GitHub authentication is required. Run: gh auth login -h github.com"
}

try {
  git rev-parse --is-inside-work-tree | Out-Null
}
catch {
  git init -b main | Out-Null
}

git branch -M main | Out-Null
git add .

$hasChanges = $false
$status = git status --porcelain
if ($status) {
  $hasChanges = $true
}

$hasCommit = $true
try {
  git rev-parse --verify HEAD | Out-Null
}
catch {
  $hasCommit = $false
}

if ($hasChanges -or -not $hasCommit) {
  git commit -m "Publish ST. Louis site on GitHub Pages"
}

$owner = gh api user -q .login
$remote = git remote

if ($remote -match "origin") {
  git push -u origin main
  $repoUrl = git remote get-url origin
}
else {
  gh repo create $RepoName --$Visibility --source . --remote origin --push | Out-Null
  $repoUrl = "https://github.com/$owner/$RepoName"
}

Write-Host ""
Write-Host "Repository:" $repoUrl
Write-Host "Pages settings:" "$repoUrl/settings/pages"
Write-Host "Preview URL:" "https://$owner.github.io/$RepoName/"
Write-Host ""
Write-Host "Next step in GitHub:"
Write-Host "1. Open the Pages settings URL above."
Write-Host "2. In Build and deployment, choose Deploy from a branch."
Write-Host "3. Select branch main and folder /(root)."
Write-Host "4. Save and wait a few minutes for the site to go live."
