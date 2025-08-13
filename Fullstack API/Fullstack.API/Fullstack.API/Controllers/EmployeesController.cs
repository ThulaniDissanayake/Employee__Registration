using Fullstack.API.Data;
using Fullstack.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Fullstack.API.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class EmployeesController : Controller
    {

        private readonly FullstackDBContext _fullstackDBContext;

        public EmployeesController(FullstackDBContext fullstackDBContext)
        {
            _fullstackDBContext = fullstackDBContext;
        }

        [HttpGet]

        public async Task<IActionResult> GetAllEmployees()
        {
          var employees = await _fullstackDBContext.Employees.ToListAsync();

            return Ok(employees);
        }


        [HttpPost]

        public async Task<IActionResult> AddEmployee([FromBody] Employee employeeRequest )
        {
            employeeRequest.Id = Guid.NewGuid();
            await _fullstackDBContext.Employees.AddAsync(employeeRequest);
            await _fullstackDBContext.SaveChangesAsync();

            return Ok(employeeRequest);

        }

        [HttpGet]
        [Route("{id:guid}")]

        public async Task<IActionResult> GetEmployee([FromRoute] Guid id)
        {
            var employee = await _fullstackDBContext.Employees.FirstOrDefaultAsync(x => x.Id == id);

            if (employee == null)
            {
                return NotFound();
            }

            return Ok(employee);
        }


        [HttpPut]
        [Route("{id:guid}")]

        public async Task<IActionResult> UpdateEmployee([FromRoute] Guid id, Employee updateEmployeeRequest)
        {
            var employee = await _fullstackDBContext.Employees.FindAsync(id);


            if (employee == null)
            {
                return NotFound();
            }

            employee.Name = updateEmployeeRequest.Name;
            employee.Email = updateEmployeeRequest.Email;
            employee.Salary = updateEmployeeRequest.Salary;
            employee.Phone = updateEmployeeRequest.Phone;
            employee.Department = updateEmployeeRequest.Department;

            await _fullstackDBContext.SaveChangesAsync();

            return Ok(employee);

        }

        [HttpDelete]
        [Route("{id:guid}")]

        public async Task<IActionResult> DeleteEmployee([FromRoute] Guid id)
        {
            var employee = await _fullstackDBContext.Employees.FindAsync(id);


            if (employee == null)
            {
                return NotFound();
            }

            _fullstackDBContext.Employees.Remove(employee);
            await _fullstackDBContext.SaveChangesAsync();

            return Ok(employee);
        }




    }
}
