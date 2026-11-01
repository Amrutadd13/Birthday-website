@REM ----------------------------------------------------------------------------
@REM WishVault Maven Wrapper for Windows
@REM ----------------------------------------------------------------------------
@echo off
setlocal

set "PROJECT_DIR=%~dp0"
set "MAVEN_HOME=%PROJECT_DIR%.mvn\apache-maven-3.9.6"

@REM Force IPv4 stack on Windows to avoid 'Network is unreachable: getsockopt'
set "MAVEN_OPTS=-Djava.net.preferIPv4Stack=true %MAVEN_OPTS%"

@REM If JAVA_HOME is not set or invalid, auto-detect Eclipse Adoptium JDK 17
if not defined JAVA_HOME (
    if exist "C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot" (
        set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot"
    )
)
if exist "%JAVA_HOME%\bin" (
    set "PATH=%JAVA_HOME%\bin;%PATH%"
)

if not exist "%MAVEN_HOME%\bin\mvn.cmd" (
    echo Error: Maven executable not found at "%MAVEN_HOME%\bin\mvn.cmd"
    exit /b 1
)

call "%MAVEN_HOME%\bin\mvn.cmd" %*
exit /b %ERRORLEVEL%
