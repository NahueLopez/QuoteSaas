using SaasPresupuesto.Application.DTOs.Auth;

namespace SaasPresupuesto.Application.Interfaces;

public interface IAuthService
{
    Task<AuthResponse> RegisterAsync(RegisterRequest request);
    Task<AuthResponse> LoginAsync(LoginRequest request);
}
