export function useToast() {
  return {
    toast: ({ title, description, variant }: { title: string; description: string; variant?: string }) => {
      // Replace with your toast logic, e.g., using a toast library
      alert(`${title}\n${description}`);
    },
  };
}