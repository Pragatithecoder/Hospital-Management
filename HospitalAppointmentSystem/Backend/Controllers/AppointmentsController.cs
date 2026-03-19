using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HospitalAppointmentSystem.Data;
using HospitalAppointmentSystem.Models;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace HospitalAppointmentSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class AppointmentsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AppointmentsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetAppointments()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);
            var role = User.FindFirst(ClaimTypes.Role)?.Value;

            if (role == "Admin")
            {
                return await _context.Appointments
                    .Include(a => a.Patient)
                    .Include(a => a.Doctor)
                    .Select(a => new { a.Id, a.AppointmentDate, a.AppointmentTime, a.Status, PatientName = a.Patient.Name, DoctorName = a.Doctor.Name })
                    .ToListAsync();
            }

            return await _context.Appointments
                .Where(a => a.PatientId == userId)
                .Include(a => a.Doctor)
                .Select(a => new { a.Id, a.AppointmentDate, a.AppointmentTime, a.Status, DoctorName = a.Doctor.Name })
                .ToListAsync();
        }

        [HttpPost]
        public async Task<IActionResult> Book(Appointment appointment)
        {
            appointment.PatientId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);

            // Conflict Check
            var conflict = await _context.Appointments.AnyAsync(a => 
                a.DoctorId == appointment.DoctorId && 
                a.AppointmentDate.Date == appointment.AppointmentDate.Date && 
                a.AppointmentTime == appointment.AppointmentTime);

            if (conflict) return BadRequest("Doctor is already booked for this time slot.");

            _context.Appointments.Add(appointment);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Appointment booked successfully" });
        }
    }
}
