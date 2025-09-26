import { 
    PopularProducts,
    SuperQuality,
    Services,
    SpacialOffer,
    Subscribe,
    CostumerReviwes,
    Footer,
    Hero
} from './sections'

import { Nav } from './components'

const App = () => (





  <main className=" relitive ">


    <Nav /> 

    <section className="xl:padding-l wide:padding-r padding-b">

      <Hero />

    </section>

    <section className="padding">

      <PopularProducts />

    </section>

    <section className="padding">

      <SuperQuality />

    </section>

    <section className="padding-x">

      <Services />

    </section>

    <section className="padding">

      <SpacialOffer />

    </section>

    <section className="padding bg-pale-blue">

      <CostumerReviwes />

    </section>

    <section className="padding sm:py-32 py-16 w-full">

      <Subscribe />

    </section>

    <section className="bg-black padding-x padding-t pb-8">

      <Footer />

    </section>



  </main>

)


export default App
