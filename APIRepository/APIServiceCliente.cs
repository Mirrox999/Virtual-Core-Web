using Virtual_Core_Web.Models;

namespace Virtual_Core_Web.APIRepository
{
    public class APIServiceCliente
    {
        private readonly APIService _service;
        private readonly string _urlRegistrarCliente;
        private readonly string _urlGetCliente;
        public APIServiceCliente() 
        {
            _service = new APIService();
            _urlRegistrarCliente = "https://localhost:7232/api/clientes";
            _urlGetCliente = "https://localhost:7232/api/clientes";
        }

        public async Task<List<Cliente>> GetClientes()
        {
            List<Cliente> clientes =new List<Cliente>();
            List<string> parameters = new List<string>();
            clientes = await _service.GetRequest<List<Cliente>>(_urlGetCliente, parameters);

            return clientes;
        }
        public async Task<List<Cliente>> RegistrarClientes(Cliente cliente)
        {
            List<Cliente> clientes = new List<Cliente>();
            List<string> parameters = new List<string>();
            clientes = await _service.PostRequest<List<Cliente>,Cliente>(_urlRegistrarCliente, cliente);

            return clientes;
        }
    }
}
