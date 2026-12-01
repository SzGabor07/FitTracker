using FitTracker.Core.DTOs;
using FitTracker.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Security.Claims;
using System.Threading.Tasks;

namespace FitTracker.API.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class DailyLogsController : ControllerBase
    {
        private readonly IDailyLogService _dailyLogService;
        public DailyLogsController(IDailyLogService dailyLogService)
        {
            _dailyLogService = dailyLogService;
        }

        private Guid GetCurrentUserId()
        {
            var idClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            return Guid.Parse(idClaim!);
        }

        [HttpPost]
        public async Task<IActionResult> CreateLog([FromBody] DailyLogCreateDto logDto)
        {
            if (logDto == null) return BadRequest("Invalid log data.");

            var createdLog = await _dailyLogService.CreateLogAsync(logDto, GetCurrentUserId());
            return CreatedAtAction(nameof(GetLogById), new { id = createdLog.Id }, createdLog);
        }

        [HttpGet]
        public async Task<IActionResult> GetAllLogs()
        {
            var logs = await _dailyLogService.GetAllLogsAsync(GetCurrentUserId());
            return Ok(logs);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetLogById(Guid id)
        {
            var log = await _dailyLogService.GetLogByIdAsync(id, GetCurrentUserId());
            if (log == null) return NotFound("The requested daily log was not found.");
            return Ok(log);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateLog(Guid id, [FromBody] DailyLogUpdateDto logDto)
        {
            var updatedLog = await _dailyLogService.UpdateLogAsync(id, logDto, GetCurrentUserId());
            if (updatedLog == null) return NotFound("The daily log to be updated was not found.");
            return Ok(updatedLog);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteLog(Guid id)
        {
            var isDeleted = await _dailyLogService.DeleteLogAsync(id, GetCurrentUserId());
            if (!isDeleted) return NotFound("The daily log to be deleted was not found.");
            return NoContent();
        }

        [HttpPost("seed")]
        public async Task<IActionResult> SeedTestData()
        {
            var success = await _dailyLogService.SeedTestDataAsync(GetCurrentUserId());
            if (!success)
                return BadRequest("Már vannak naplóid! Ha újra akarod seedelni, előbb töröld a meglévőket.");

            return Ok("14 napnyi tesztadat sikeresen generálva a fiókodhoz!");
        }
    }
}