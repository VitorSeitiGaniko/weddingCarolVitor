/* ----------------------------------------------------------------
   Edite aqui os marcos da nossa história.
   ---------------------------------------------------------------- */
import { motion, type Variants } from 'framer-motion';
import {
  ImagePrimeiroEncontro,
  ImageCasamento,
  ImageMorarJunto,
  ImageNoivado,
} from '../../../../assets/images';

const MOMENTOS: { ano: string; titulo: string; descricao: string; imagem?: string; alt?: string }[] = [
  {
    ano: '2020',
    titulo: 'O primeiro encontro',
    descricao:
      'O destino cruzou nossos caminhos no momento mais improvável, trazendo amor e esperança em plena pandemia.',
    imagem: ImagePrimeiroEncontro,
    alt: 'Carol e Vitor celebrando o casamento',
  },
  {
    ano: '2023',
    titulo: 'Nosso novo lar',
    descricao:
      'Demos um novo e lindo passo: escolhemos nosso cantinho em Santo André para começar a história da nossa família',
    imagem: ImageMorarJunto,
    alt: 'Carol e Vitor celebrando o novo lar',
  },
  {
    ano: '2025',
    titulo: 'O noivado em Paris',
    descricao:
      'Um sonho inesquecível! Sob o céu de Paris, com muitas lágrimas de alegria e um "sim" emocionado, prometemos um ao outro uma vida inteira juntos.',
    imagem: ImageNoivado,
    alt: 'Carol e Vitor em Paris durante o noivado',
  },
  {
    ano: '2027',
    titulo: 'O grande dia',
    descricao:
      'E agora chegou a hora de celebrar o nosso amor ao lado de quem mais amamos. O nosso "para sempre" começa aqui.',
    imagem: ImageCasamento,
    alt: 'Carol e Vitor celebrando o casamento',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.2, // espera 200ms antes do 1º bloco
      staggerChildren: 0.15, // intervalo de 150ms entre cada bloco
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const Story = () => {
  return (
    <section aria-label='Nossa história' className='border-t border-line bg-sand px-6 py-16 sm:py-20'>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className='text-center'
      >
        <p className='mb-4 font-sans text-xs font-medium uppercase tracking-[4px] text-accent'>
          Nossa História
        </p>
        <h2 className='font-heading font-medium tracking-tight text-ink text-[clamp(30px,5vw,46px)]'>
          De onde viemos até aqui
        </h2>
      </motion.div>

      <ol className='relative mx-auto mt-12 max-w-[760px]'>
        {/* Linha central / lateral */}
        <span
          aria-hidden='true'
          className='absolute top-0 bottom-0 left-4 w-px bg-line sm:left-1/2 sm:-translate-x-1/2'
        />

        {MOMENTOS.map((momento, index) => {
          const ladoEsquerdo = index % 2 === 0;

          return (
            <motion.li
              key={momento.ano}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.35, margin: '0px 0px -120px 0px' }}
              transition={{
                duration: 0.7 + index * 0.2, // 0.7s, 0.9s, 1.1s, 1.3s
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative mb-12 pl-12 last:mb-0 sm:grid sm:grid-cols-2 sm:items-center sm:gap-6 sm:pl-0 ${
                ladoEsquerdo ? 'sm:text-right' : 'sm:text-left'
              }`}
            >
              {/* Ponto na linha */}
              <span
                aria-hidden='true'
                className={
                  'absolute top-0 left-auto h-3.5 w-3.5 rounded-full border-2 border-accent bg-cream md:left-1/2 md:-translate-x-1/2'
                }
              />

              <div className={ladoEsquerdo ? 'sm:col-start-1' : 'sm:col-start-2'}>
                <div className='rounded-2xl border border-line bg-card px-6 py-5 shadow-soft'>
                  <span className='font-sans text-xs font-medium uppercase tracking-[3px] text-accent'>
                    {momento.ano}
                  </span>
                  <h3 className='mt-1 font-heading text-[24px] leading-tight text-ink'>{momento.titulo}</h3>
                  <p className='mt-2 text-pretty text-[15px] leading-relaxed text-body'>
                    {momento.descricao}
                  </p>
                </div>
              </div>

              {momento.imagem && (
                <div
                  className={`mt-4 overflow-hidden rounded-2xl border border-line shadow-soft sm:mt-0 ${
                    ladoEsquerdo ? 'sm:col-start-2' : 'sm:col-start-1 sm:row-start-1'
                  }`}
                >
                  <img src={momento.imagem} alt={momento.alt} className='block h-auto w-full' />
                </div>
              )}
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
};

export { Story };
