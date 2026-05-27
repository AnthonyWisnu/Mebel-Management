"use client";

import { Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteUser } from "@/server/actions/users";

type DeleteUserFormProps = {
  disabled?: boolean;
  name: string;
  userId: string;
};

export function DeleteUserForm({ disabled, name, userId }: DeleteUserFormProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button
          className="mt-2 inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-destructive hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={disabled}
          type="button"
        >
          <Trash2 className="size-3 text-destructive" aria-hidden="true" />
          Hapus
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-2">
            <Trash2 className="size-5 text-destructive" aria-hidden="true" />
            <AlertDialogTitle>Hapus User</AlertDialogTitle>
          </div>
          <AlertDialogDescription>
            User {name} akan dihapus permanen dan tidak dapat dikembalikan.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <form action={deleteUser}>
            <input name="user_id" type="hidden" value={userId} />
            <AlertDialogAction
              className="border border-destructive bg-white text-destructive hover:bg-destructive hover:text-white"
              type="submit"
            >
              Hapus
            </AlertDialogAction>
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
