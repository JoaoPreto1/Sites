# Liga o telemóvel Android ao Lanternas pelo cabo USB.
# O telemóvel passa a ver o "localhost:3020" do computador, e o Chrome do telemóvel abre a aula de hoje.
# Requisitos: depuração USB ligada no telemóvel e o servidor a correr (npm run dev).

$adb = Join-Path $env:LOCALAPPDATA 'Android\Sdk\platform-tools\adb.exe'
if (-not (Test-Path $adb)) { Write-Host 'Não encontrei o adb (Android SDK platform-tools).'; exit 1 }

# o servidor tem de estar ligado
try { Invoke-WebRequest -Uri 'http://127.0.0.1:3020/api/progresso' -UseBasicParsing -TimeoutSec 3 | Out-Null }
catch { Write-Host 'O servidor não está a correr. Abre outro terminal na pasta lanternas e corre: npm run dev'; exit 1 }

$dispositivos = & $adb devices | Select-String -Pattern "`tdevice$"
if (-not $dispositivos) {
  Write-Host 'Nenhum telemóvel ligado (ou falta autorizar).'
  Write-Host '1. No telemóvel: Definições > Acerca do telefone > toca 7 vezes em "Número de compilação".'
  Write-Host '2. Definições > Sistema > Opções de programador > liga "Depuração USB".'
  Write-Host '3. Liga o cabo e aceita "Permitir depuração USB" no telemóvel. Depois corre isto outra vez.'
  exit 1
}

# o localhost:3020 do telemóvel passa a ser o do computador
& $adb reverse tcp:3020 tcp:3020 | Out-Null
Write-Host 'Ligado: no telemóvel, http://localhost:3020 é o Lanternas deste computador.'

# abre a página que prepara a app (ou passa o progresso, se já estiver preparada)
& $adb shell am start -a android.intent.action.VIEW -d 'http://localhost:3020/app' com.android.chrome | Out-Null
Write-Host 'Abri o Lanternas no Chrome do telemóvel, na página "App sem computador".'
Write-Host '1. Toca em "Preparar a app" e espera pelo "Pronto!" (guarda uns 35 MB no telemóvel).'
Write-Host '2. Instala: menu do Chrome (três pontos) > "Instalar app" ou "Adicionar ao ecrã principal".'
Write-Host '3. Já podes desligar o cabo: a app funciona sozinha.'
Write-Host 'Mais tarde, com o cabo ligado, a mesma página passa o progresso entre o telemóvel e o computador.'
