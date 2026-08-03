using CampusLifeOS.Application.Common.Models;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.DependencyInjection;

namespace CampusLifeOS.API.Controllers.v1
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public abstract class BaseApiController : ControllerBase
    {
        private ISender _sender = null!;

        protected ISender Sender => _sender ??= HttpContext.RequestServices.GetRequiredService<ISender>();

        protected IActionResult HandleResult<T>(Result<T> result)
        {
            if (result == null) return NotFound();
            if (result.IsSuccess && result.Value != null)
                return Ok(ApiResponse<T>.Ok(result.Value));
            if (result.IsSuccess && result.Value == null)
                return NotFound();
            
            return BadRequest(ApiResponse<T>.Fail(result.Error));
        }

        protected IActionResult HandleResult(Result result)
        {
            if (result == null) return NotFound();
            if (result.IsSuccess)
                return Ok(new ApiResponse<object> { Success = true, Message = "Success" });
            
            return BadRequest(ApiResponse<object>.Fail(result.Error));
        }
    }
}
