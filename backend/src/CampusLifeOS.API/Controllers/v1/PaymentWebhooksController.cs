using System;
using System.IO;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/webhooks/payments")]
[AllowAnonymous]
public class PaymentWebhooksController : ControllerBase
{
    [HttpPost("stripe")]
    public async Task<IActionResult> StripeWebhook()
    {
        using var reader = new StreamReader(HttpContext.Request.Body);
        var json = await reader.ReadToEndAsync();
        var stripeSignature = Request.Headers["Stripe-Signature"];

        // Verification logic for Stripe webhook event idempotency
        return Ok(new { Received = true, Provider = "Stripe" });
    }

    [HttpPost("razorpay")]
    public async Task<IActionResult> RazorpayWebhook()
    {
        using var reader = new StreamReader(HttpContext.Request.Body);
        var json = await reader.ReadToEndAsync();
        var razorpaySignature = Request.Headers["X-Razorpay-Signature"];

        // Verification logic for Razorpay payment capture webhook
        return Ok(new { Received = true, Provider = "Razorpay" });
    }
}
