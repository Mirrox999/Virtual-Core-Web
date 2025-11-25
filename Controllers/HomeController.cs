using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using Virtual_Core_Web.APIRepository;
using Virtual_Core_Web.Models;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace Virtual_Core_Web.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;
        private List<Cliente> clientes;

        public HomeController(ILogger<HomeController> logger)
        {
            _logger = logger;
        }

        public IActionResult Index()
        {
            return View();
        }

        public IActionResult contacto()
        {
            return View();
        }
        public IActionResult nosotros()
        {
            return View();
        }
        public async Task<IActionResult> opiniones()
        {
            List<Cliente> clientes = new List<Cliente>();
            APIServiceCliente apiService = new APIServiceCliente();
            clientes = await apiService.GetClientes();
            return View(clientes);
        }

        [HttpPost]
        public async Task<IActionResult> RegistrarCliente(Cliente cliente)
        {
            List<Cliente> clientes = new List<Cliente>();
            APIServiceCliente apiService = new APIServiceCliente();
            clientes = await apiService.RegistrarClientes(cliente);
            return View("Clientes",clientes);
        }

        public IActionResult paginas()
        {
            return View();
        }
        public IActionResult tutoriales()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}
