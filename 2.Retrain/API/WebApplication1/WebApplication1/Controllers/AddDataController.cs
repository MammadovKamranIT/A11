using Microsoft.AspNetCore.Mvc;
using WebApplication1.DTOs;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace WebApplication1.Controllers
{


    [ApiController]
    [Route("api/[controller]")] 
    public class AddDataController : ControllerBase
    {


        private readonly HttpClient _httpClient;

        public AddDataController(IHttpClientFactory factory)
        {


            _httpClient = factory.CreateClient("ai");


        }



        [HttpPost("addRow")]

        public async Task Predict(AddRow row)

        {

            var result = await _httpClient.PostAsJsonAsync("/addRow", row);


        }

            
        [HttpPost("addCsv")]
        public async Task ForwardCsv(IFormFile file)

        {


            using var content = new MultipartFormDataContent();
            using var fileStream = file.OpenReadStream();
            using var streamContent = new StreamContent(fileStream);
            content.Add(streamContent, "file", file.FileName);

            var result = await _httpClient.PostAsync("/addCsv", content);




        }



        [HttpPost("retrain")]
        public async Task<IActionResult> retrain() 

        {

            var response = await _httpClient.PostAsync("/retrain", null);
            var content = await response.Content.ReadAsStringAsync();


            return StatusCode((int)response.StatusCode, content);

           

        }



    }

      
}
