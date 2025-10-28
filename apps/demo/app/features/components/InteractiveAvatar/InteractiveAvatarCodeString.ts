interface InteractiveAvatarCodeStringProps {
  propValues: Record<string, any>;
  childrenText: string;
}

export function interactiveAvatarCodeString({ propValues, childrenText }: InteractiveAvatarCodeStringProps): string {
  const fallbackText = childrenText || 'CN';
  const size = propValues.size || 'md';
  
  // Map size to className
  const getSizeClasses = (size: string) => {
    switch (size) {
      case 'xs':
        return { avatar: 'h-5 w-5', fallback: 'text-xs' };
      case 'sm':
        return { avatar: 'h-8 w-8', fallback: 'text-xs' };
      case 'md':
        return { avatar: 'h-10 w-10', fallback: 'text-sm' };
      case 'lg':
        return { avatar: 'h-12 w-12', fallback: 'text-base' };
      case 'xl':
        return { avatar: 'h-16 w-16', fallback: 'text-lg' };
      default:
        return { avatar: 'h-10 w-10', fallback: 'text-sm' };
    }
  };

  const sizeClasses = getSizeClasses(size);

  return `<Avatar className="${sizeClasses.avatar}">
  <AvatarImage src="https://github.com/shadcn.png" alt="Avatar" />
  <AvatarFallback className="${sizeClasses.fallback}">${fallbackText}</AvatarFallback>
</Avatar>`;
}