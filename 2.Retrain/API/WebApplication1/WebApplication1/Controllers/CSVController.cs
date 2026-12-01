using Microsoft.AspNetCore.Mvc;
using WebApplication1.DTOs;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace WebApplication1.Controllers
{


    [ApiController]
    [Route("api/[controller]")] 
    public class CSVController : ControllerBase
    {


        private readonly HttpClient _httpClient;

        public CSVController(IHttpClientFactory factory)
        {


            _httpClient = factory.CreateClient("ai");


        }


        [HttpPost("forward")]
        public async Task<IActionResult> ForwardCsv(IFormFile file)

        {


            using var content = new MultipartFormDataContent();
            using var fileStream = file.OpenReadStream();
            using var streamContent = new StreamContent(fileStream);
            content.Add(streamContent, "file", file.FileName);

            var result = await _httpClient.PostAsync("/append-csv", content);


            return NoContent();



        }


    }

      
}
