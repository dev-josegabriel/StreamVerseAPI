
package br.com.josegabrieldev.streamverse.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.josegabrieldev.streamverse.model.Video;

import java.util.List;

public interface VideoRepository extends JpaRepository<Video, Long> {
	List<Video> findByConteudoIdOrderByTemporadaAscNumeroAsc(Long conteudoId);
}
