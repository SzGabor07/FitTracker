using System;
using System.Collections.Generic;
using FitTracker.Core.Entities;
using System.Text;
using FitTracker.Core.DTOs;

namespace FitTracker.Services.Interfaces
{
    public interface IDailyLogService
    {
        Task<DailyLogResponseDto> CreateLogAsync(DailyLogCreateDto newLogDto, Guid userId);
        Task<IEnumerable<DailyLogResponseDto>> GetAllLogsAsync(Guid userId);
        Task<DailyLogResponseDto?> GetLogByIdAsync(Guid id, Guid userId);
        Task<DailyLogResponseDto?> UpdateLogAsync(Guid id, DailyLogUpdateDto updatedLogDto, Guid userId);
        Task<bool> DeleteLogAsync(Guid id, Guid userId);

        Task<bool> SeedTestDataAsync(Guid userId);
    }
}
