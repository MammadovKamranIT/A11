using Microsoft.AspNetCore.Mvc;
using WebApplication1.DTOs;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ValuesController : ControllerBase
    {


        private readonly HttpClient _httpClient;

        public ValuesController(IHttpClientFactory factory)
        {


            _httpClient = factory.CreateClient("ai");


        }


        [HttpPost]
        public async Task<IActionResult> Predict([FromBody] PredictIn predict)

        {

            var result = await _httpClient.PostAsJsonAsync("/predict", predict);

            if (!result.IsSuccessStatusCode)


            {

                return StatusCode((int)result.StatusCode, await result.Content.ReadAsStringAsync());


            }

            if (predict.Price == null)

            {

                var prediction = await result.Content.ReadFromJsonAsync<PredictOut>();

                return Ok(prediction);

            }

            else { return NoContent(); }


        }

    }

      
}
