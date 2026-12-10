; Instalador de Mesa 5e para Windows (sin permisos de administrador; los datos del usuario no se tocan)
Unicode true
!include "MUI2.nsh"
!include "FileFunc.nsh"
!ifndef VERSION
  !define VERSION "1.0.0"
!endif
!define APPNAME "Mesa 5e"
!define EXE "Mesa 5e.exe"
!define UNKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Mesa5e"
Name "${APPNAME}"
OutFile "dist\Mesa5e-Setup-${VERSION}.exe"
InstallDir "$LOCALAPPDATA\Programs\Mesa 5e"
InstallDirRegKey HKCU "Software\Mesa5e" "InstallDir"
RequestExecutionLevel user
SetCompressor /SOLID lzma
BrandingText "Mesa 5e ${VERSION}"
VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "Mesa 5e"
VIAddVersionKey "FileDescription" "Instalador de Mesa 5e"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "ProductVersion" "${VERSION}"
VIAddVersionKey "CompanyName" "Mesa 5e"
VIAddVersionKey "LegalCopyright" "Mesa 5e"
!define MUI_ICON "build\icon.ico"
!define MUI_UNICON "build\icon.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Instalar Mesa 5e"
!define MUI_WELCOMEPAGE_TEXT "Mesa 5e: hoja de personaje y mesa virtual para D&D 5e.$\r$\n$\r$\nUsa la misma cuenta que la página y la app del celular: tus personajes, mapas y partidas aparecen acá también.$\r$\n$\r$\nSi ya tenías Mesa 5e instalado, se actualiza sin borrar tus datos."
!define MUI_FINISHPAGE_RUN "$INSTDIR\${EXE}"
!define MUI_FINISHPAGE_RUN_TEXT "Abrir Mesa 5e"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Spanish"

Section "Mesa 5e" SecMain
  SetOutPath "$INSTDIR"
  ; si está abierto, se cierra para poder actualizar (los datos quedan en la carpeta del usuario)
  nsExec::Exec 'taskkill /F /IM "${EXE}"'
  Sleep 800
  File /r "dist\win-unpacked\*.*"
  WriteUninstaller "$INSTDIR\Desinstalar Mesa 5e.exe"
  CreateShortCut "$DESKTOP\Mesa 5e.lnk" "$INSTDIR\${EXE}" "" "$INSTDIR\${EXE}" 0
  CreateDirectory "$SMPROGRAMS\Mesa 5e"
  CreateShortCut "$SMPROGRAMS\Mesa 5e\Mesa 5e.lnk" "$INSTDIR\${EXE}" "" "$INSTDIR\${EXE}" 0
  CreateShortCut "$SMPROGRAMS\Mesa 5e\Desinstalar Mesa 5e.lnk" "$INSTDIR\Desinstalar Mesa 5e.exe"
  ; enlace mesa5e:// para volver del ingreso con Google
  WriteRegStr HKCU "Software\Classes\mesa5e" "" "URL:Mesa 5e"
  WriteRegStr HKCU "Software\Classes\mesa5e" "URL Protocol" ""
  WriteRegStr HKCU "Software\Classes\mesa5e\DefaultIcon" "" "$INSTDIR\${EXE},0"
  WriteRegStr HKCU "Software\Classes\mesa5e\shell\open\command" "" '"$INSTDIR\${EXE}" "%1"'
  WriteRegStr HKCU "Software\Mesa5e" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "Software\Mesa5e" "Version" "${VERSION}"
  WriteRegStr HKCU "${UNKEY}" "DisplayName" "Mesa 5e"
  WriteRegStr HKCU "${UNKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNKEY}" "Publisher" "Mesa 5e"
  WriteRegStr HKCU "${UNKEY}" "DisplayIcon" "$INSTDIR\${EXE},0"
  WriteRegStr HKCU "${UNKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNKEY}" "UninstallString" '"$INSTDIR\Desinstalar Mesa 5e.exe"'
  WriteRegDWORD HKCU "${UNKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNKEY}" "NoRepair" 1
  ${GetSize} "$INSTDIR" "/S=0K" $0 $1 $2
  IntFmt $0 "0x%08X" $0
  WriteRegDWORD HKCU "${UNKEY}" "EstimatedSize" "$0"
SectionEnd

Section "Uninstall"
  nsExec::Exec 'taskkill /F /IM "${EXE}"'
  Sleep 500
  Delete "$DESKTOP\Mesa 5e.lnk"
  RMDir /r "$SMPROGRAMS\Mesa 5e"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "Software\Classes\mesa5e"
  DeleteRegKey HKCU "${UNKEY}"
  DeleteRegKey HKCU "Software\Mesa5e"
  ; los personajes, mapas y respaldos NO se borran (quedan en tu cuenta, en AppData y en Documentos\Mesa 5e)
SectionEnd
