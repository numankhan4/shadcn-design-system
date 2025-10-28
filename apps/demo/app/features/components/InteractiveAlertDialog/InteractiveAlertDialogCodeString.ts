interface InteractiveAlertDialogCodeStringProps {
  propValues: Record<string, any>;
  childrenText: string;
}

export function interactiveAlertDialogCodeString({ propValues, childrenText }: InteractiveAlertDialogCodeStringProps): string {
  const triggerText = childrenText || 'Delete Account';
  const triggerProps = propValues.disabled ? ' disabled' : '';

  return `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive"${triggerProps}>
      ${triggerText}
    </Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your
        account and remove your data from our servers.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`;
}