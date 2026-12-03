import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageIntro } from '@/components/restaurant/common';
import { pageHead } from '@/data/restaurant';
import { RESERVATION_URL } from '@/lib/reservations';

export const Route=createFileRoute('/rezervace')({head:()=>pageHead('Rezervace stolu | La Padella Olomouc','Rezervace stolu La Padella Olomouc online – vyberte počet osob, datum a čas v rezervačním systému Choice.','/rezervace'),component:Reservations});

function Reservations(){return <><PageIntro eyebrow="Un tavolo per voi" title="Váš stůl už čeká." description="Ve dvou, s rodinou nebo s přáteli. Naplánujte si chvíli, která bude chutnat po Itálii."/><section className="section"><div className="wrap reservation-grid"><div className="min-w-0"><h2 className="display text-4xl mb-6">Dáme si<br/>spolu něco dobrého?</h2><p className="body-copy">Vyberte si den, čas a počet hostů. Rezervace se odešle přímo do rezervačního systému restaurace a potvrzení obdržíte e-mailem.</p><p className="notice">Pro větší skupiny nebo zvláštní příležitosti nás prosím kontaktujte telefonicky.</p></div><div className="min-w-0 bg-muted rounded-md p-8 flex flex-col items-start gap-5"><div><div className="eyebrow text-primary mb-3">Online</div><h3 className="display text-2xl">Rezervovat stůl</h3></div><p className="body-copy">Kliknutím otevřete rezervační stránku La Padella Olomouc, kde vyberete datum, čas a počet hostů.</p><Button asChild size="lg"><a href={RESERVATION_URL}>Rezervovat stůl <ArrowUpRight/></a></Button></div></div></section></>}
