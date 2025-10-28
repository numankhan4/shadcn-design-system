/**
 * Extended Components
 *
 * These components build upon the base shadcn/ui components to provide
 * additional functionality while maintaining compatibility and updatability.
 *
 * Architecture:
 * - Base components (ui/) remain unchanged for easy shadcn updates
 * - Extended components (extended/) add features on top of base components
 * - Composite components (composite/) combine multiple components for complex use cases
 */

// Button
export {ButtonAsync} from "./button-async"
export {InputPassword} from "./input-password"

// Phone Input
export { PhoneInput } from "./PhoneInput"
export {AvatarExtended} from "./avatarextended"
export {RequiredInput} from "./RequiredInput"
export {SidebarExtended} from "./sidebar-extended"
