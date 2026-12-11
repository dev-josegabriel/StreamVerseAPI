
package br.com.josegabrieldev.streamverse.controller;

import java.util.List;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import br.com.josegabrieldev.streamverse.model.Video;
import br.com.josegabrieldev.streamverse.service.VideoService;

@RestController
//@RequestMapping("/videos")
@RequiredArgsConstructor
public class VideoController {

	private final VideoService videoService;

	@GetMapping("/conteudos/{id}/videos")
	public List<Video> listar(@PathVariable Long id) {
		return videoService.listar(id);
	}

	@GetMapping("/videos/{id}")
	public ResponseEntity<Video> buscarPorId(@PathVariable Long id) {

		Video video = videoService.buscarPorId(id);

		if (video == null) {
			return ResponseEntity.notFound().build();
		}

		return ResponseEntity.ok(video);
	}

	@PostMapping("/conteudos/{id}/videos")
	public ResponseEntity<Video> cadastrar(@PathVariable Long id, @RequestBody Video video) {

		Video salvo = videoService.cadastrar(id, video);

		return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
	}

	@PutMapping("/videos/{id}")
	public ResponseEntity<Video> atualizar(
			@PathVariable Long id,
			@RequestBody Video video) {

		Video atualizado = videoService.atualizar(id, video);

		if (atualizado == null) {
			return ResponseEntity.notFound().build();
		}

		return ResponseEntity.ok(atualizado);
	}


	@PutMapping("/videos/{id}/progresso")
	public ResponseEntity<Video> atualizarProgresso(
			@PathVariable Long id,
			@RequestBody Video dados) {

		Video atualizado = videoService.atualizarProgresso(
				id,
				dados.getSegundosAssistidos()
		);

		if (atualizado == null) {
			return ResponseEntity.notFound().build();
		}

		return ResponseEntity.ok(atualizado);
	}

	@DeleteMapping("/videos/{id}")
	public ResponseEntity<Void> excluir(@PathVariable Long id) {

		boolean excluiu = videoService.excluir(id);

		if (!excluiu) {
			return ResponseEntity.notFound().build();
		}

		return ResponseEntity.noContent().build();
	}
}
