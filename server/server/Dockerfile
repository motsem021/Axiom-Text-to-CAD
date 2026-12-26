# Base image
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
USER $APP_UID
WORKDIR /app
EXPOSE 8080
EXPOSE 8081


# Build stage
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
ARG BUILD_CONFIGURATION=Release

WORKDIR /src

COPY ["server/server.csproj", "server/"]
COPY ["server.ServiceDefaults/server.ServiceDefaults.csproj", "server.ServiceDefaults/"]

# Install EF Core CLI
RUN dotnet tool install --global dotnet-ef --version 10.0.12
ENV PATH="$PATH:/root/.dotnet/tools"

RUN dotnet restore "./server/server.csproj"

COPY . .

WORKDIR "/src/server"

RUN dotnet build "./server.csproj" \
    -c $BUILD_CONFIGURATION \
    -o /app/build


# Publish stage
FROM build AS publish
ARG BUILD_CONFIGURATION=Release

RUN dotnet publish "./server.csproj" \
    -c $BUILD_CONFIGURATION \
    -o /app/publish \
    /p:UseAppHost=false


# Final stage
FROM base AS final

WORKDIR /app

COPY --from=publish /app/publish .

ENTRYPOINT ["dotnet", "server.dll"]