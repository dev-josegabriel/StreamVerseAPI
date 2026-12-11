package br.com.josegabrieldev.streamverse.controller;

import br.com.josegabrieldev.streamverse.model.Conteudo;
import br.com.josegabrieldev.streamverse.service.ConteudoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/conteudos")
@RequiredArgsConstructor
public class ConteudoController {

	private final ConteudoService conteudoService;

	@GetMapping
	public List<Conteudo> listarTodos() {
		return conteudoService.listar();
	}

	@GetMapping("/{id}")
	public ResponseEntity<Conteudo> buscarPorId(@PathVariable Long id) {

		Conteudo conteudo = conteudoService.buscarPorId(id);

		if (conteudo == null) {
			return ResponseEntity.notFound().build();
		}

		return ResponseEntity.ok(conteudo);
	}

	@PostMapping
	public ResponseEntity<Conteudo> cadastrar(@RequestBody Conteudo conteudo) {
		Conteudo salvo = conteudoService.cadastrar(conteudo);
		return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
	}

	@PutMapping("/{id}")
	public ResponseEntity<Conteudo> atualizar(@PathVariable Long id, @RequestBody Conteudo dados) {
		Conteudo atualizado = conteudoService.atualizar(id, dados);
		if (atualizado == null) {
			return ResponseEntity.notFound().build();
		}

		return ResponseEntity.ok(atualizado);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deletar(@PathVariable Long id) {

		boolean excluiu = conteudoService.deletar(id);

		if (!excluiu) {
			return ResponseEntity.notFound().build();
		}

		return ResponseEntity.noContent().build();
	}

}
