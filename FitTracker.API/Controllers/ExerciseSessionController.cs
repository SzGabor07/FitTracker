using FitTracker.Core.DTOs;
using FitTracker.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Threading.Tasks;

namespace FitTracker.API.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class ExerciseSessionsController : ControllerBase
    {
        private readonly IExerciseSessionService _exerciseService;

        public ExerciseSessionsController(IExerciseSessionService exerciseService)
        {
            _exerciseService = exerciseService;
        }

        [HttpPost("{dailyLogId}")]
        public async Task<IActionResult> AddExercise(Guid dailyLogId, [FromBody] ExerciseSessionCreateDto exerciseDto)
        {
            if (exerciseDto == null) return BadRequest("Invalid exercise data.");

            try
            {
                var createdExercise = await _exerciseService.AddExerciseToLogAsync(dailyLogId, exerciseDto);
                return Ok(createdExercise);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.InnerException?.Message ?? ex.Message);
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateExercise(Guid id, [FromBody] ExerciseSessionUpdateDto updateDto)
        {
            if (updateDto == null) return BadRequest("Invalid exercise data.");

            var updatedExercise = await _exerciseService.UpdateExerciseAsync(id, updateDto);
            if (updatedExercise == null) return NotFound("The exercise to be updated was not found.");

            return Ok(updatedExercise);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteExercise(Guid id)
        {
            var isDeleted = await _exerciseService.DeleteExerciseAsync(id);
            if (!isDeleted) return NotFound("The exercise to be deleted was not found.");

            return NoContent();
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetExercise(Guid id)
        {
            var exercise = await _exerciseService.GetExerciseByIdAsync(id);
            if (exercise == null) return NotFound("The requested exercise was not found.");

            return Ok(exercise);
        }
    }
}