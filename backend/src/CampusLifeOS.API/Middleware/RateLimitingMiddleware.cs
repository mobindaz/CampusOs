using System;
using System.Collections.Concurrent;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;

namespace CampusLifeOS.API.Middleware
{
    public class RateLimitingMiddleware
    {
        private readonly RequestDelegate _next;
        private static readonly ConcurrentDictionary<string, (int count, DateTime expires)> _cache = new();

        public RateLimitingMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            var endpoint = context.GetEndpoint();
            var isAuth = context.Request.Path.StartsWithSegments("/api/v1/auth");
            var limit = isAuth ? 5 : 100;
            var window = TimeSpan.FromMinutes(1);

            var ipAddress = context.Connection.RemoteIpAddress?.ToString() ?? "unknown";
            var key = $"{ipAddress}_{isAuth}";

            var now = DateTime.UtcNow;

            _cache.AddOrUpdate(key,
                _ => (1, now.Add(window)),
                (_, value) =>
                {
                    if (now > value.expires)
                    {
                        return (1, now.Add(window));
                    }
                    return (value.count + 1, value.expires);
                });

            if (_cache.TryGetValue(key, out var current) && current.count > limit)
            {
                context.Response.StatusCode = StatusCodes.Status429TooManyRequests;
                await context.Response.WriteAsync("Rate limit exceeded. Try again later.");
                return;
            }

            await _next(context);
        }
    }
}
