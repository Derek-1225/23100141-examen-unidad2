import Header from './components/Header.tsx';
import TicketSummary from './components/TicketSummary.tsx';
import TicketForm from './components/TicketForm.tsx';
import TicketList from './components/TicketList.tsx';
import { TicketProvider } from './context/TicketProvider.tsx';

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <TicketProvider>
          <TicketSummary />
          <div className="workspace">
            <TicketForm />
            <TicketList />
          </div>
        </TicketProvider>
      </main>
      <footer>ISC ALL RIGHT RESERVED © 2026</footer>
    </div>
  );
}
