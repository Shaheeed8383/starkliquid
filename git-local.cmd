@echo off
if exist "%~dp0.tools\MinGit\cmd\git.exe" (
 "%~dp0.tools\MinGit\cmd\git.exe" -C "%~dp0." %*
) else (
 git -C "%~dp0." %*
)
