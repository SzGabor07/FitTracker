using System;
using System.Collections.Generic;

namespace FitTracker.Core.Entities
{
    public class User
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string Username { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;
        public ICollection<DailyLog> DailyLogs { get; set; } = new List<DailyLog>();
    }
}