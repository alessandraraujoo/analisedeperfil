import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { CheckCircle, Star, Users, TrendingUp, Brain, Target, Award, ArrowRight } from 'lucide-react'
import './App.css'

// Importando as imagens
import profileAnalysisImg from './assets/06cJqPmuA89B.png'
import discTestImg from './assets/6ktWkciQdakb.jpg'
import professionalMappingImg from './assets/jfmUcZPlsKpU.jpeg'
import marketingIdentityImg from './assets/rwvDLDCAUESB.jpg'

function App() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleCTAClick = () => {
    window.open('https://pay.kiwify.com.br/DrR1skr', '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Análise de Perfil</span>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Vagas Limitadas
            </Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                  🚀 Transformação Pessoal e Profissional
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Desvende Seu <span className="text-blue-600">Potencial</span>
                </h1>
                <h2 className="text-xl lg:text-2xl text-gray-600 leading-relaxed">
                  Transforme Sua Carreira e Vida Pessoal com a Análise de Perfil Completa
                </h2>
                <p className="text-lg text-gray-500">
                  Chega de Dúvidas e Incertezas. Descubra Quem Você Realmente É e Onde Pode Chegar.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handleCTAClick}
                  size="lg" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Quero Minha Análise Agora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Apenas R$ 297,00</span>
                </div>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                        {i}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">+500 pessoas transformadas</span>
                </div>
                <div className="flex items-center space-x-1">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-600 ml-1">4.9/5</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img 
                  src={profileAnalysisImg} 
                  alt="Análise de Perfil Profissional" 
                  className="rounded-2xl shadow-2xl w-full"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-purple-200 rounded-full opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Você se sente perdido(a) em sua jornada?
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Você já se perguntou por que algumas coisas na sua vida parecem não fluir? Por que você se sente estagnado(a) na carreira, com dificuldades nos relacionamentos ou simplesmente sem um propósito claro?
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Falta de Direção",
                description: "Sem saber quais são seus talentos naturais e onde focar sua energia."
              },
              {
                icon: TrendingUp,
                title: "Estagnação Profissional",
                description: "Sentindo que não está crescendo ou aproveitando seu verdadeiro potencial."
              },
              {
                icon: Users,
                title: "Relacionamentos Difíceis",
                description: "Dificuldades de comunicação e entendimento com colegas, família e amigos."
              }
            ].map((item, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                    <item.icon className="h-8 w-8 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={discTestImg} 
                alt="Teste DISC Completo" 
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            
            <div className="space-y-8">
              <div>
                <Badge className="bg-green-100 text-green-800 mb-4">
                  ✨ A Solução
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                  Análise de Perfil – Seu Mapa para o Sucesso
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  A Análise de Perfil é muito mais do que um simples teste. É uma ferramenta poderosa de autoconhecimento que irá mapear suas características comportamentais, suas habilidades inatas, seus motivadores e até mesmo seus pontos de estresse.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "Seu Perfil Comportamental Dominante",
                  "Suas Maiores Forças e Talentos",
                  "Pontos de Melhoria e Desafios",
                  "Ambientes Ideais para o Seu Desenvolvimento",
                  "Seus Motivadores Internos",
                  "Como Lidar com o Estresse"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button 
                onClick={handleCTAClick}
                size="lg" 
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Começar Minha Transformação
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* For Advanced Users Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <Badge className="bg-purple-100 text-purple-800 mb-4">
                  🎯 Para Você que Já Busca Crescimento
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                  O Próximo Nível do Seu Autoconhecimento
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Se você já está em uma jornada de desenvolvimento pessoal e profissional, a Análise de Perfil é o próximo passo lógico para aprofundar seu autoconhecimento e otimizar seus resultados.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Esta análise não é apenas para quem está começando; é para quem busca excelência. Ela refina sua percepção sobre si mesmo(a) e sobre os outros, aprimorando sua comunicação, liderança e capacidade de adaptação.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Award, label: "Líderes" },
                  { icon: TrendingUp, label: "Empreendedores" },
                  { icon: Users, label: "Coaches" },
                  { icon: Target, label: "Alta Performance" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-2 p-3 bg-purple-50 rounded-lg">
                    <item.icon className="h-5 w-5 text-purple-600" />
                    <span className="text-purple-800 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <img 
                src={professionalMappingImg} 
                alt="Mapeamento de Perfil Profissional" 
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              O que Nossos Clientes Dizem
            </h2>
            <p className="text-xl text-gray-600">
              Mais de 500 pessoas já transformaram suas vidas
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria S.",
                role: "Empresária",
                content: "A Análise de Perfil foi um divisor de águas na minha carreira. Entendi por que eu me sentia tão esgotada no meu antigo trabalho e encontrei um caminho que realmente me realiza.",
                rating: 5
              },
              {
                name: "João P.",
                role: "Desenvolvedor de Software",
                content: "Eu sempre soube que tinha potencial, mas não sabia como direcioná-lo. A análise me deu a clareza que eu precisava para focar nas minhas forças e parar de lutar contra minhas fraquezas.",
                rating: 5
              },
              {
                name: "Ana L.",
                role: "Coach de Carreira",
                content: "Recomendo a Análise de Perfil para qualquer pessoa que queira se conhecer melhor e tomar decisões mais conscientes. É um investimento que vale cada centavo!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 italic">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-3xl lg:text-5xl font-bold">
              Não Deixe Para Depois: Transforme Sua Vida Hoje!
            </h2>
            <p className="text-xl opacity-90 leading-relaxed">
              O futuro que você deseja começa com o autoconhecimento. A Análise de Perfil é a chave para destravar seu potencial, alinhar suas ações com seus objetivos e viver uma vida com mais propósito e realização.
            </p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto">
              <div className="space-y-4">
                <div className="text-4xl font-bold">R$ 297,00</div>
                <div className="text-lg opacity-90">Investimento único</div>
                <Button 
                  onClick={handleCTAClick}
                  size="lg" 
                  className="w-full bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  QUERO MINHA ANÁLISE DE PERFIL AGORA!
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <p className="text-sm opacity-75">
                  ✅ Relatório completo e personalizado<br/>
                  ✅ Vagas limitadas<br/>
                  ✅ Transformação garantida
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Brain className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">Análise de Perfil</span>
            </div>
            <p className="text-gray-400">
              Transformando vidas através do autoconhecimento
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

