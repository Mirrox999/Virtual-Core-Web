using Microsoft.AspNetCore.Http;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Channels;

namespace Virtual_Core_Web.APIRepository
{
    public class APIService
    {
        private System.Net.Http.HttpClient _httpClient;
        public APIService() { }

        public async Task<TResponse> GetRequest<TResponse>(string url, List<string> parameters) where TResponse : class
        {
            try
            {
                var queryParams = "";
                foreach (var parameter in parameters)
                {
                    queryParams = queryParams + parameter + "/";
                }
                _httpClient = new HttpClient();

                var response = await _httpClient.SendAsync(new HttpRequestMessage(HttpMethod.Get, url + queryParams)
                {
                });

                response.EnsureSuccessStatusCode();
                var stringData = await response.Content.ReadAsStringAsync();
                TResponse data = JsonConvert.DeserializeObject<TResponse>(stringData);

                return data;

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public async Task<TResponse> PostRequest<TResponse, TRequest>(string url, TRequest requestObject) where TResponse : class where TRequest : class
        {
            try
            {
                String result = string.Empty;

                _httpClient = new HttpClient();

                var request = JsonConvert.SerializeObject(requestObject);

                using (_httpClient = new HttpClient())
                {

                    string jsonString = JsonConvert.SerializeObject(requestObject, Formatting.Indented);
                    StringContent content = new StringContent(jsonString, Encoding.UTF8, "application/json");
                    _httpClient.DefaultRequestHeaders.Clear();
                    _httpClient.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
                    var response = await _httpClient.PostAsync(url, content);
                    result = await response.Content.ReadAsStringAsync();
                }

                TResponse data = JsonConvert.DeserializeObject<TResponse>(result);

                return data;

            }
            catch (Exception ex)
            {
                throw ex;
            }

        }
    }
}