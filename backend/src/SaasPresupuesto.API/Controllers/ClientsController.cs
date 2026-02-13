using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SaasPresupuesto.Application.DTOs.Clients;
using SaasPresupuesto.Application.Interfaces;

namespace SaasPresupuesto.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ClientsController : ControllerBase
{
    private readonly IClientService _clientService;

    public ClientsController(IClientService clientService) => _clientService = clientService;

    private string UserId => User.FindFirstValue(ClaimTypes.NameIdentifier)!;

    [HttpGet]
    public async Task<ActionResult<List<ClientResponse>>> GetAll()
    {
        var clients = await _clientService.GetAllAsync(UserId);
        return Ok(clients);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<ClientResponse>> GetById(Guid id)
    {
        var client = await _clientService.GetByIdAsync(UserId, id);
        return client == null ? NotFound() : Ok(client);
    }

    [HttpPost]
    public async Task<ActionResult<ClientResponse>> Create([FromBody] CreateClientRequest request)
    {
        var client = await _clientService.CreateAsync(UserId, request);
        return CreatedAtAction(nameof(GetById), new { id = client.Id }, client);
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult<ClientResponse>> Update(Guid id, [FromBody] UpdateClientRequest request)
    {
        var client = await _clientService.UpdateAsync(UserId, id, request);
        return client == null ? NotFound() : Ok(client);
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var deleted = await _clientService.DeleteAsync(UserId, id);
        return deleted ? NoContent() : NotFound();
    }
}
