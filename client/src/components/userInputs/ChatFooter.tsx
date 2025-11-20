export default function ChatFooter() {
  return (
    <footer className="bg-primary text-primary">
      <div className="mx-auto text-xs text-center font-mono">
        <p>&copy; {new Date().getFullYear()} AI Galaxy. All rights reserved.</p>
      </div>
    </footer>
  );
}

