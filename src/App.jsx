import { useState } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Card from './components/Card/Card';
import Lista from './components/Lista/Lista';
import Button from './components/Button/Button';
import Badge from './components/Badge/Badge';
import Input from './components/Input/Input';
import Alert from './components/Alert/Alert';

const URL_IMAGEM = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

function App() {
  const [treinador, setTreinador] = useState('');
  const [enviado, setEnviado] = useState(false);

  const nomeValido = treinador.trim().length >= 3;
  const erroNome = enviado && !nomeValido ? 'O nome do treinador precisa ter pelo menos 3 letras.' : '';

  // Os mesmos Pokémon da atividade anterior, agora com Badges de tipo
  const iniciais = [
    { id: 1, titulo: 'Bulbasaur', descricao: 'Carrega uma semente nas costas que cresce junto com ele.', tipo: 'Planta', cor: 'green' },
    { id: 4, titulo: 'Charmander', descricao: 'A chama na ponta da cauda mostra a força e o humor dele.', tipo: 'Fogo', cor: 'red' },
    { id: 7, titulo: 'Squirtle', descricao: 'Se protege dentro do casco e ataca com jatos de água.', tipo: 'Água', cor: 'blue' },
  ];

  const minhaEquipe = ['Pikachu', 'Charizard', 'Gengar', 'Lapras', 'Snorlax', 'Dragonite'];

  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <Header titulo="Pokédex UI - Biblioteca de Componentes" />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-4 py-8">
        <section>
          <h2 className="mb-4 text-2xl font-bold text-gray-800">Button</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Ver Pokédex</Button>
            <Button variant="secondary">Cancelar</Button>
            <Button variant="success">Capturar</Button>
            <Button variant="danger">Soltar Pokémon</Button>
            <Button variant="outline">Detalhes</Button>
            <Button variant="primary" size="sm">Pequeno</Button>
            <Button variant="primary" size="lg">Grande</Button>
            <Button variant="primary" disabled>Sem Pokébolas</Button>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold text-gray-800">Badge (tipos)</h2>
          <div className="flex flex-wrap gap-2">
            <Badge color="blue">Água</Badge>
            <Badge color="green">Planta</Badge>
            <Badge color="red">Fogo</Badge>
            <Badge color="yellow">Elétrico</Badge>
            <Badge color="gray">Normal</Badge>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold text-gray-800">Card (refatorado da atividade 1)</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {iniciais.map((pokemon) => (
              <Card
                key={pokemon.id}
                titulo={pokemon.titulo}
                descricao={pokemon.descricao}
                imagem={`${URL_IMAGEM}/${pokemon.id}.png`}
              >
                <Badge color={pokemon.cor}>{pokemon.tipo}</Badge>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold text-gray-800">Input</h2>
          <div className="flex max-w-md flex-col gap-4">
            <Input
              label="Nome do treinador"
              placeholder="Ex.: Ash"
              value={treinador}
              onChange={(e) => setTreinador(e.target.value)}
              error={erroNome}
            />
            <Button variant="primary" onClick={() => setEnviado(true)}>
              Começar jornada
            </Button>
            {enviado && nomeValido && <Alert variant="success">Bem-vindo(a), {treinador.trim()}! Sua jornada começou.</Alert>}
            {enviado && !nomeValido && <Alert variant="error">Corrija o nome antes de continuar.</Alert>}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold text-gray-800">Alert</h2>
          <div className="flex flex-col gap-3">
            <Alert variant="success">Pikachu foi capturado!</Alert>
            <Alert variant="error">O Pokémon fugiu da Pokébola.</Alert>
            <Alert variant="warning">Você só tem 2 Pokébolas restantes.</Alert>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold text-gray-800">Minha equipe</h2>
          <Lista itens={minhaEquipe} />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
