#Requires -Version 7.4
# Run the actual portable launcher against a new Windows-local profile, without a debug port.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes
$exePath = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot 'dist/windows/Studiry.exe')).Path
$testRoot = Join-Path $PSScriptRoot ('test-results/desktop-smoke/' + [Guid]::NewGuid().ToString('N'))

New-Item -ItemType Directory -Path $testRoot | Out-Null
$testRoot = (Resolve-Path -LiteralPath $testRoot).Path

function Start-StudiryVerification {
  $timer = [System.Diagnostics.Stopwatch]::StartNew()
  $launcher = Start-Process -FilePath $exePath -PassThru -WindowStyle Hidden -WorkingDirectory $testRoot -ArgumentList '--force-renderer-accessibility' -Environment @{LOCALAPPDATA=$testRoot; APPDATA=$testRoot}
  do {
    Start-Sleep -Milliseconds 180
    $appProcess = Get-CimInstance Win32_Process -Filter "Name='Studiry.exe' AND ParentProcessId=$($launcher.Id)" | Select-Object -First 1
    if ($appProcess) {
      $process = Get-Process -Id $appProcess.ProcessId -ErrorAction SilentlyContinue
      if ($process.MainWindowHandle -ne 0 -and $process.MainWindowHandle) {
        $element = [System.Windows.Automation.AutomationElement]::FromHandle($process.MainWindowHandle)
        if ($element) {
          $elapsed = [math]::Round($timer.Elapsed.TotalSeconds,2)
          Write-Host "Window ready in $elapsed s. Title = $($process.MainWindowTitle)"
          return @{launcher=$launcher; process=$process; window=$element}
        }
      }
    }
  } while ($timer.Elapsed.TotalSeconds -lt 45 -and !$launcher.HasExited)
  throw "No app window available. Launcher exited = $($launcher.HasExited)"
}
function Stop-StudiryVerification ($instance) {
  if ($instance -and !$instance.process.HasExited) { $instance.process.CloseMainWindow() | Out-Null }
  if ($instance -and !$instance.launcher.WaitForExit(20000)) { throw "Portable app still running" }
}

function Find-StudiryControl ([string] $name, [string] $type = "Button") {
  $until = [datetime]::UtcNow.AddSeconds(6)
  $condition = [System.Windows.Automation.PropertyCondition]::new([System.Windows.Automation.AutomationElement]::NameProperty, $name)
  do {
    $controls = $instance.window.FindAll([System.Windows.Automation.TreeScope]::Descendants, $condition)
    foreach ($control in $controls) {
      if ($control.Current.ControlType.ProgrammaticName -eq "ControlType.$type") { return $control }
    }
    Start-Sleep -Milliseconds 80
  } while ([datetime]::UtcNow -lt $until)
  throw "Missing $type $name"
}
function Invoke-StudiryButton ([string] $name) {
  $element = Find-StudiryControl $name
  $element.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
}
function Set-StudiryField ([string] $name, [string] $value) {
  $element = Find-StudiryControl $name "Edit"
  $element.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern).SetValue($value)
}
function Select-StudiryRole ([string] $name) {
  $element = Find-StudiryControl $name "RadioButton"
  $element.GetCurrentPattern([System.Windows.Automation.SelectionItemPattern]::Pattern).Select()
}

$password = [Guid]::NewGuid().ToString()
$testMail = 'study-owner@example.test'
$instance = Start-StudiryVerification
try {
  Select-StudiryRole 'Предприниматель'
  Invoke-StudiryButton 'Продолжить'
  Set-StudiryField 'Название команды' 'Школа тестирования'
  Set-StudiryField 'Направление работы' 'Физика'
  Invoke-StudiryButton 'Продолжить'
  Set-StudiryField 'Ваше имя' 'Мария'
  Set-StudiryField 'Электронная почта' $testMail
  Set-StudiryField 'Пароль' $password
  Invoke-StudiryButton 'Создать аккаунт'
  $null = Find-StudiryControl 'Школа тестирования' 'Text'
  $null = Find-StudiryControl 'Администратор' 'Text'
  $null = Find-StudiryControl 'Скопировать код'
  if (!(Test-Path -LiteralPath (Join-Path $testRoot 'Studiry/Desktop/studiry.sqlite'))) {
    throw "Expected a new SQLite database in the test profile"
  }
  Write-Host "Registration OK"
  Invoke-StudiryButton 'Финансы'
  $null = Find-StudiryControl 'Вся команда'
  $null = Find-StudiryControl 'Добавить операцию'
  Write-Host "Admin finance menu OK"
  Invoke-StudiryButton 'Выйти'
  $null = Find-StudiryControl 'Зарегистрироваться'
} finally { Stop-StudiryVerification $instance }
$instance = Start-StudiryVerification
try {
  Set-StudiryField 'Электронная почта' $testMail
  Set-StudiryField 'Пароль' $password
  Invoke-StudiryButton 'Войти'
  $null = Find-StudiryControl 'Школа тестирования' 'Text'
  Write-Host "After restart, same team OK"
} finally { Stop-StudiryVerification $instance }
