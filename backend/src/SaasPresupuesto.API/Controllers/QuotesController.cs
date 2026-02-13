using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SaasPresupuesto.Application.DTOs.Quotes;
using SaasPresupuesto.Application.Interfaces;

namespace SaasPresupuesto.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class QuotesController : ControllerBase
{
    private readonly IQuoteService _quoteService;

    public QuotesController(IQuoteService quoteService) => _quoteService = quoteService;

    private string UserId => User.FindFirstValue(ClaimTypes.NameIdentifier)!;

    [HttpGet]
    public async Task<ActionResult<List<QuoteListItemResponse>>> GetAll()
    {
        var quotes = await _quoteService.GetAllAsync(UserId);
        return Ok(quotes);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<QuoteResponse>> GetById(Guid id)
    {
        var quote = await _quoteService.GetByIdAsync(UserId, id);
        return quote == null ? NotFound() : Ok(quote);
    }

    [HttpPost]
    public async Task<ActionResult<QuoteResponse>> Create([FromBody] CreateQuoteRequest request)
    {
        var quote = await _quoteService.CreateAsync(UserId, request);
        return CreatedAtAction(nameof(GetById), new { id = quote.Id }, quote);
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult<QuoteResponse>> Update(Guid id, [FromBody] UpdateQuoteRequest request)
    {
        var quote = await _quoteService.UpdateAsync(UserId, id, request);
        return quote == null ? NotFound() : Ok(quote);
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var deleted = await _quoteService.DeleteAsync(UserId, id);
        return deleted ? NoContent() : NotFound();
    }

    // ─── Public Link ────────────────────────────────────────────────────────

    [HttpPost("{id:guid}/share")]
    public async Task<IActionResult> GenerateLink(Guid id)
    {
        try
        {
            var token = await _quoteService.GeneratePublicLinkAsync(UserId, id);
            return Ok(new { token, url = $"/p/{token}" });
        }
        catch (KeyNotFoundException)
        {
            return NotFound();
        }
    }

    // ─── Public Routes (no auth) ────────────────────────────────────────────

    [AllowAnonymous]
    [HttpGet("public/{token:guid}")]
    public async Task<ActionResult<QuoteResponse>> GetPublic(Guid token)
    {
        var quote = await _quoteService.GetByPublicTokenAsync(token);
        return quote == null ? NotFound() : Ok(quote);
    }

    [AllowAnonymous]
    [HttpPost("public/{token:guid}/accept")]
    public async Task<IActionResult> AcceptPublic(Guid token)
    {
        var accepted = await _quoteService.AcceptByTokenAsync(token);
        return accepted ? Ok(new { message = "Presupuesto aceptado" }) : NotFound();
    }
}
