FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

COPY ["CampusLifeOS.API/CampusLifeOS.API.csproj", "CampusLifeOS.API/"]
COPY ["CampusLifeOS.Application/CampusLifeOS.Application.csproj", "CampusLifeOS.Application/"]
COPY ["CampusLifeOS.Domain/CampusLifeOS.Domain.csproj", "CampusLifeOS.Domain/"]
COPY ["CampusLifeOS.Infrastructure/CampusLifeOS.Infrastructure.csproj", "CampusLifeOS.Infrastructure/"]

RUN dotnet restore "CampusLifeOS.API/CampusLifeOS.API.csproj"
COPY . .
WORKDIR "/src/CampusLifeOS.API"
RUN dotnet build "CampusLifeOS.API.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "CampusLifeOS.API.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS runtime
WORKDIR /app
COPY --from=publish /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "CampusLifeOS.API.dll"]
