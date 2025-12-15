import { Home } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <Home className="h-6 w-6" />
      </div>
      <span className="text-2xl font-bold font-headline">RoomEase</span>
    </div>
  );
}
