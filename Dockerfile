# ビルド用イメージ
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /app

# プロジェクトファイルをコピーして復元
COPY ./backend/CSharpExecutorAPI/*.csproj ./
RUN dotnet restore

# ソースコードをコピーしてビルド
COPY ./backend/CSharpExecutorAPI/. ./
RUN dotnet publish -c Release -o out

# 実行用イメージ
FROM mcr.microsoft.com/dotnet/aspnet:9.0
WORKDIR /app
COPY --from=build /app/out .

ENTRYPOINT ["dotnet", "CSharpExecutorAPI.dll"]
