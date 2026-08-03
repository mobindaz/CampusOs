using System;
using Microsoft.AspNetCore.Authorization;

namespace CampusLifeOS.API.Authentication
{
    [AttributeUsage(AttributeTargets.Method | AttributeTargets.Class, Inherited = false)]
    public class HasPermissionAttribute : AuthorizeAttribute
    {
        public HasPermissionAttribute(string permission) : base(permission)
        {
            Policy = $"permission:{permission}";
        }
    }
}
