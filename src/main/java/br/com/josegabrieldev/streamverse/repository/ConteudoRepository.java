package br.com.josegabrieldev.streamverse.repository;

import br.com.josegabrieldev.streamverse.model.Conteudo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConteudoRepository extends JpaRepository<Conteudo, Long> {
	
}