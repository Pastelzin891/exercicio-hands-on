
    const apiUrl = 'https://tech4me-alunos.fly.dev/alunos';
    const tabela = document.querySelector('#tabelaAlunos tbody');

    
    async function listarAlunos(url = apiUrl) {
      tabela.innerHTML = '';
      const res = await fetch(url);
      const alunos = await res.json();
      alunos.forEach(aluno => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${aluno.nome}</td>
          <td>${aluno.turma}</td>
          <td>${aluno.matricula}</td>
          <td><button onclick="deletarAluno('${aluno._id}')">Deletar</button></td>
        `;
        tabela.appendChild(tr);
      });
    }

    
    document.querySelector('#form-busca').addEventListener('submit', async (e) => {
      e.preventDefault();
      const nome = document.querySelector('#nomeBusca').value;
      if(!nome) return;
      const res = await fetch(apiUrl);
      const alunos = await res.json();
      const filtrados = alunos.filter(a => a.nome.toLowerCase().includes(nome.toLowerCase()));
      tabela.innerHTML = '';
      filtrados.forEach(aluno => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${aluno.nome}</td>
          <td>${aluno.turma}</td>
          <td>${aluno.matricula}</td>
          <td><button onclick="deletarAluno('${aluno._id}')">Deletar</button></td>
        `;
        tabela.appendChild(tr);
      });
    });

   
    document.querySelector('#form-turma').addEventListener('submit', async (e) => {
      e.preventDefault();
      const turma = document.querySelector('#turmaSelect').value;
      const res = await fetch(apiUrl);
      const alunos = await res.json();
      const filtrados = turma ? alunos.filter(a => a.turma === turma) : alunos;
      tabela.innerHTML = '';
      filtrados.forEach(aluno => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${aluno.nome}</td>
          <td>${aluno.turma}</td>
          <td>${aluno.matricula}</td>
          <td><button onclick="deletarAluno('${aluno._id}')">Deletar</button></td>
        `;
        tabela.appendChild(tr);
      });
    });

    
    document.querySelector('#form-cadastro').addEventListener('submit', async (e) => {
      e.preventDefault();
      const nome = document.querySelector('#nomeAluno').value;
      const turma = document.querySelector('#turmaAluno').value;
      const matricula = document.querySelector('#matriculaAluno').value;

      await fetch(apiUrl, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({nome, turma, matricula})
      });

      alert('Aluno cadastrado com sucesso!');
      document.querySelector('#form-cadastro').reset();
      listarAlunos();
    });

    
    async function deletarAluno(id) {
      if(!confirm('Deseja realmente deletar este aluno?')) return;
      await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
      listarAlunos();
    }

    
    document.querySelector('#btnListar').addEventListener('click', () => {
      listarAlunos();
    });

    listarAlunos();
