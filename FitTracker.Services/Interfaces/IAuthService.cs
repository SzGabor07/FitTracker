using FitTracker.Core.DTOs;
using System;
using System.Collections.Generic;
using System.Text;

namespace FitTracker.Services.Interfaces
{
    public interface IAuthService
    {
        Task<AuthResponseDto?> RegisterAsync(AuthRequestDto dto);
        Task<AuthResponseDto?> LoginAsync(AuthRequestDto dto);
    }
}
