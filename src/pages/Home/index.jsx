import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'

import Button from '../../components/Button'

import { Title, 
  Container,
  Form,
  ContainerInputs,
  Input,
  InputLabel } from './styles'

import TopBackground from '../../components/TopBackground'


function Home() {

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  const navigate = useNavigate()

  async function registerNewUser() {
    await api.post('/usuarios', {
      name: inputName.current.value,
      age: parseInt(inputAge.current.value),
      email: inputEmail.current.value
    })

    inputName.current.value = ''
    inputAge.current.value = ''
    inputEmail.current.value = ''
  }

  return (
    <Container>
      <TopBackground />
  
      <Form>
        <Title>Cadastrar Usuário</Title>

        <ContainerInputs>
            <div>
              <InputLabel>Nome<span> *</span></InputLabel>
              <Input type="text" placeholder="Nome do usuário" ref={inputName} />
            </div>
            <div>
              <InputLabel>Idade<span> *</span></InputLabel>
              <Input type="number" placeholder="Idade do usuário" ref={inputAge} />
            </div>
        </ContainerInputs>
        <div style={{ width: '100%' }}>
          <InputLabel>E-mail<span> *</span></InputLabel>
          <Input type="email" placeholder="E-mail do usuário" ref={inputEmail} />
        </div>

        <Button type="button" onClick={registerNewUser} theme="primary">
          Cadastrar Usuário
        </Button>

        <Button type="button" onClick={() => navigate('/lista-de-usuarios')} >Ver Lista de Usuários</Button>
      </Form>

    </Container>
  )
}

export default Home
