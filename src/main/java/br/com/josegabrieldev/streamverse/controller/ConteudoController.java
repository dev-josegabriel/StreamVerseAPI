package br.com.josegabrieldev.streamverse.controller;

import br.com.josegabrieldev.streamverse.model.Conteudo;
import org.springframework.web.bind.annotation.*;

// Conteudo

@RestController
@RequestMapping("/conteudos")
public class ConteudoController {

	@GetMapping
	public String listar() {
		return "Listando Conteúdo...";
	}

	@GetMapping("/{id}")
	public String buscarPorId(@PathVariable Long id) {

		if (id < 100) {
			return "ID menor que 100";
		} else {
			return "Id igual a 100 ou maior";
		}

	}

	@PostMapping
	public Conteudo cadastrar(@RequestBody Conteudo conteudo) {
		return conteudo;
	}

	@PutMapping("/{id}")
	public String atualizar(@PathVariable Long id, @RequestBody Conteudo conteudo) {

		String titulo = conteudo.getTitulo();
		return "Alterando o conteúdo com ID: " + id + " para o título: " + titulo;
	}

	@DeleteMapping("/{id}")
	public String  deletar(@PathVariable Long id) {
		return "Deletando o conteúdo com ID: " + id;
	}

}
