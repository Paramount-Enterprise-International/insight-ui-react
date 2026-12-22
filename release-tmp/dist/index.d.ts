import * as React$1 from 'react';
import React__default, { HTMLAttributes, ReactNode, ReactElement, CSSProperties, JSX } from 'react';
import { Observable } from 'rxjs';

declare const I_ICON_NAMES: {
    readonly add: "fa-solid fa-plus";
    readonly 'angle-down': "fa-solid fa-angle-down";
    readonly 'angle-up': "fa-solid fa-angle-up";
    readonly 'arrow-down': "fa-solid fa-arrow-down";
    readonly 'arrow-up': "fa-solid fa-arrow-up";
    readonly back: "fa-solid fa-chevron-left";
    readonly bars: "fa-solid fa-bars";
    readonly cancel: "fa-solid fa-xmark";
    readonly calendar: "fa-solid fa-calendar-days";
    readonly check: "fa-solid fa-check";
    readonly 'check-circle': "fa-solid fa-circle-check";
    readonly code: "fa-solid fa-code";
    readonly delete: "fa-solid fa-trash";
    readonly edit: "fa-solid fa-pen";
    readonly ellipsis: "fa-solid fa-ellipsis";
    readonly exclamation: "fa-solid fa-circle-exclamation";
    readonly 'file-excel': "fa-solid fa-file-excel";
    readonly 'file-pdf': "fa-solid fa-file-pdf";
    readonly 'folder-open': "fa-solid fa-folder-open";
    readonly hashtag: "fa-solid fa-hashtag";
    readonly info: "fa-solid fa-circle-info";
    readonly 'layer-group': "fa-solid fa-layer-group";
    readonly link: "fa-solid fa-arrow-up-right-from-square";
    readonly maximize: "fa-solid fa-window-maximize";
    readonly 'map-marker': "fa-solid fa-location-dot";
    readonly next: "fa-solid fa-chevron-right";
    readonly prev: "fa-solid fa-chevron-left";
    readonly up: "fa-solid fa-angle-up";
    readonly down: "fa-solid fa-angle-down";
    readonly save: "fa-solid fa-floppy-disk";
    readonly signature: "fa-solid fa-file-signature";
    readonly 'sort-asc': "fa-solid fa-arrow-down-a-z";
    readonly 'sort-dsc': "fa-solid fa-arrow-down-z-a";
    readonly sync: "fa-solid fa-arrows-rotate";
    readonly tags: "fa-solid fa-tags";
    readonly user: "fa-solid fa-user";
    readonly users: "fa-solid fa-users";
    readonly unlock: "fa-solid fa-unlock";
    readonly upload: "fa-solid fa-cloud-arrow-up";
    readonly view: "fa-solid fa-eye";
    readonly x: "fa-solid fa-xmark";
    readonly 'x-circle': "fa-solid fa-circle-xmark";
};
declare const I_ICON_SIZES: {
    readonly '3xs': "i-icon-3xs";
    readonly '2xs': "i-icon-2xs";
    readonly xs: "i-icon-xs";
    readonly sm: "i-icon-sm";
    readonly md: "i-icon-md";
    readonly lg: "i-icon-lg";
    readonly xl: "i-icon-xl";
    readonly '2xl': "i-icon-2xl";
    readonly '3xl': "i-icon-3xl";
    readonly '4xl': "i-icon-4xl";
};
type IIconName = keyof typeof I_ICON_NAMES;
type IIconSize = keyof typeof I_ICON_SIZES;
/**
 * Autocomplete for aliases + allow raw FA class strings
 */
type IIconInput = IIconName | (string & {});
type IIconProps = Omit<React__default.HTMLAttributes<HTMLElement>, 'children'> & {
    icon: IIconInput;
    size?: IIconSize;
};
declare function IIcon(props: IIconProps): React__default.JSX.Element;

type IFormControlErrorMessage = {
    required?: string;
    requiredTrue?: string;
    minlength?: string;
    maxlength?: string;
    pattern?: string;
    email?: string;
    min?: string;
    max?: string;
    [key: string]: string | undefined;
};
type IUISize = '3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type IUIVariant = 'primary' | 'info' | 'warning' | 'danger' | 'success' | 'outline';
type IErrorContext = {
    label: string;
    error: unknown;
    control?: unknown;
};
type IErrors = Record<string, unknown>;

type IButtonType = 'button' | 'submit' | 'reset';
type IButtonSize = Extract<IUISize, '3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg'>;
type IButtonVariant = Extract<IUIVariant, 'primary' | 'warning' | 'danger' | 'success' | 'outline'>;
type IButtonProps = Omit<React__default.HTMLAttributes<HTMLElement>, 'children' | 'onClick'> & {
    placeholder?: boolean;
    disabled?: boolean;
    loading?: boolean;
    type?: IButtonType;
    loadingText?: string;
    variant?: IButtonVariant;
    size?: IButtonSize;
    icon?: IIconInput;
    onClick?: (event: MouseEvent) => void;
    /** Router support */
    routerLink?: string;
    queryParams?: Record<string, unknown>;
    fragment?: string;
    state?: unknown;
    /** Anchor support */
    href?: string;
    target?: '_blank' | '_self' | '_parent' | '_top';
    rel?: string;
    children?: React__default.ReactNode;
};
declare function IButton(props: IButtonProps): React__default.JSX.Element;

interface IActionPlaceholderProps {
    size?: IButtonSize;
    className?: string;
}
declare function IActionPlaceholder({ size, className, }: IActionPlaceholderProps): React$1.JSX.Element;

type IAvatarShape = 'circle' | 'square' | 'rounded-square';
type IAvatarSize = number | IIconSize;
type IAvatarProps = Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
    /** Primary image URL. Falls back to `fallbackSrc`, then the user icon. */
    src?: string | null;
    alt?: string;
    size?: IAvatarSize;
    shape?: IAvatarShape;
    fallbackSrc?: string | null;
};
declare function IAvatar(props: IAvatarProps): React$1.JSX.Element;

type IBannerVariant = 'neutral' | 'primary' | 'success' | 'info' | 'warning' | 'danger';
interface IBannerProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onClose'> {
    message?: string | null;
    variant?: IBannerVariant;
    prefixIcon?: string;
    suffixIcon?: string;
    children?: ReactNode;
    closable?: boolean;
    closeLabel?: string;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    onClose?: (event: MouseEvent) => void;
}
declare function IBanner({ message, variant, prefixIcon, suffixIcon, children, closable, closeLabel, open, defaultOpen, onOpenChange, onClose, className, ...rest }: IBannerProps): React$1.JSX.Element;

type RouterLinkInput = string | unknown[] | undefined;
type ICardProps = Omit<React__default.HTMLAttributes<HTMLElement>, 'children' | 'onClick'> & {
    href?: string | null;
    routerLink?: RouterLinkInput;
    queryParams?: Record<string, unknown> | null;
    fragment?: string;
    replaceUrl?: boolean;
    skipLocationChange?: boolean;
    state?: Record<string, unknown>;
    target?: '_self' | '_blank' | '_parent' | '_top' | string;
    rel?: string | null;
    disabled?: boolean;
    onClick?: (ev: React__default.MouseEvent<HTMLAnchorElement>) => void;
    children?: React__default.ReactNode;
};
declare function ICard(props: ICardProps): React__default.JSX.Element;
declare function ICardImage(props: React__default.ImgHTMLAttributes<HTMLImageElement>): React__default.JSX.Element;
declare function ICardBody(props: React__default.HTMLAttributes<HTMLElement>): React__default.JSX.Element;
declare function ICardFooter(props: React__default.HTMLAttributes<HTMLElement>): React__default.JSX.Element;

type ICodeHighlighter = 'auto' | 'hljs' | 'none';
type ICodeViewerFileLoaded = {
    file: string;
    language: string;
};
type ICodeViewerProps = React__default.HTMLAttributes<HTMLElement> & {
    language?: string | null;
    file?: string | null;
    code?: string | null;
    wrap?: boolean;
    compact?: boolean;
    /** default false */
    lineNumbers?: boolean;
    /** overlay controls */
    overlay?: boolean;
    showFileType?: boolean;
    copy?: boolean;
    /** if true => scroll, and if height specified => scroll forced */
    scroll?: boolean;
    /** "wrap" | "auto" | 300 | "300" | "300px" */
    height?: unknown;
    highlighter?: ICodeHighlighter;
    onFileLoaded?: (e: ICodeViewerFileLoaded) => void;
};
declare function ICodeViewer(props: ICodeViewerProps): React__default.JSX.Element;

/** Date input with a calendar panel and form control wrapper. */

type IDatepickerPanelPosition = 'top' | 'bottom' | 'left' | 'right' | 'top left' | 'top right' | 'bottom left' | 'bottom right';
type IDatepickerProps = Omit<React__default.HTMLAttributes<HTMLElement>, 'onChange' | 'children'> & {
    placeholder?: string;
    disabled?: boolean;
    invalid?: boolean;
    format?: string;
    displayFormat?: string;
    panelPosition?: IDatepickerPanelPosition;
    portalToBody?: boolean;
    matchTriggerWidth?: boolean;
    panelOffset?: number;
    /** Angular parity: accepts Date | string | null */
    value?: Date | string | null;
    /** Angular parity event name */
    onChanged?: (value: Date | null) => void;
};
type IFCDatepickerProps = Omit<React__default.HTMLAttributes<HTMLElement>, 'onChange' | 'children'> & {
    label?: string;
    placeholder?: string;
    format?: string;
    displayFormat?: string;
    panelPosition?: IDatepickerPanelPosition;
    portalToBody?: boolean;
    matchTriggerWidth?: boolean;
    panelOffset?: number;
    value?: Date | string | null;
    onChange?: (v: Date | null) => void;
    disabled?: boolean;
    /** React-side validation flags */
    required?: boolean;
    invalid?: boolean;
    errorMessage?: IFormControlErrorMessage;
    errorKey?: string;
};
declare function IDatepicker(props: IDatepickerProps): React__default.JSX.Element;
declare function IFCDatepicker(props: IFCDatepickerProps): React__default.JSX.Element;

type IDialogConfig<TData = any> = {
    id?: string;
    data?: TData;
    width?: string;
    height?: string;
    disableClose?: boolean;
    backdropClose?: boolean;
};
type IAlertData = {
    title: string;
    description: string;
    type: 'information' | 'success' | 'warning' | 'danger';
};
type IConfirmData = {
    title: string;
    description: string;
    type: 'information' | 'success' | 'warning' | 'danger';
    reason?: boolean;
};
type Listener$1<T> = (value: T) => void;
declare class IDialogRef<TResult = any> {
    private _closed;
    private _result;
    private _listeners;
    private _resolve;
    private _promise;
    constructor();
    close(result?: TResult): void;
    /** Promise style */
    afterClosed(): Promise<TResult | undefined>;
    /** Observable-like subscribe (no rxjs dependency) */
    subscribe(cb: Listener$1<TResult | undefined>): () => void;
}
type IDialogInstance<TData = any, TResult = any> = {
    id: string;
    component: React__default.ComponentType<any>;
    config: Required<IDialogConfig<TData>>;
    ref: IDialogRef<TResult>;
};
type IDialogApi = {
    dialogs: IDialogInstance[];
    open: <TData = any, TResult = any>(component: React__default.ComponentType<any>, config?: IDialogConfig<TData>) => IDialogRef<TResult>;
    closeById: (id: string, result?: any) => void;
    closeAll: () => void;
};
declare function useIDialog(): IDialogApi;
/** React equivalent to inject(I_DIALOG_DATA) */
declare function useIDialogData<T = any>(): T;
/** React equivalent to inject(IDialogRef) */
declare function useIDialogRef<TResult = any>(): IDialogRef<TResult>;
type IDialogProviderProps = {
    children?: ReactNode;
};
declare function IDialogProvider(props: IDialogProviderProps): React__default.JSX.Element;
type IDialogContainerProps = React__default.HTMLAttributes<HTMLElement> & {
    instance?: IDialogInstance;
    config?: IDialogConfig;
    isTopMost?: boolean;
    onClose?: () => void;
};
/** Dialog overlay shared by service instances and directly controlled content. */
declare function IDialogContainer({ instance, config, isTopMost, onClose, children, className, ...rest }: IDialogContainerProps): React__default.JSX.Element;
/** Put this once near app root (Option A) */
declare function IDialogOutlet(): React__default.JSX.Element;
type IDialogCloseProps = {
    result?: any;
    children?: React__default.ReactElement<React__default.HTMLAttributes<HTMLElement>>;
    className?: string;
};
declare function IDialogClose(props: IDialogCloseProps): React__default.ReactElement<React__default.HTMLAttributes<HTMLElement>, string | React__default.JSXElementConstructor<any>>;
type IDialogActionTypes = {
    type: 'cancel' | 'save' | 'ok' | 'confirm' | 'custom';
};
type IDialogActionType = IDialogActionTypes['type'];
type IDialogActionCancel = {
    type: 'cancel';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionSave = {
    type: 'save';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionOK = {
    type: 'ok';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionConfirm = {
    type: 'confirm';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionCustom = {
    type: 'custom';
    label: string;
    variant?: IButtonVariant;
    icon?: IIconName | string;
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
    onClick?: () => void;
};
type IDialogActionObject = IDialogActionCancel | IDialogActionSave | IDialogActionOK | IDialogActionConfirm | IDialogActionCustom;
type IDialogAction = IDialogActionType | IDialogActionObject;
type IDialogProps = React__default.HTMLAttributes<HTMLElement> & {
    title?: string;
    actions?: IDialogAction[];
    /** on* prefix (matches Angular Outputs) */
    onOk?: (value?: any) => void;
    onConfirm?: (value?: any) => void;
    onSave?: (value?: any) => void;
    onCustomAction?: (action: IDialogActionObject) => void;
    children?: ReactNode;
};
declare function IDialog(props: IDialogProps): React__default.JSX.Element;
declare function IAlert(): React__default.JSX.Element;
declare function useIAlert(): {
    show: (data: IAlertData) => Promise<boolean>;
    information: (title: string, description: string) => Promise<boolean>;
    success: (title: string, description: string) => Promise<boolean>;
    warning: (title: string, description: string) => Promise<boolean>;
    danger: (title: string, description: string) => Promise<boolean>;
};
declare function IConfirm(): React__default.JSX.Element;
declare function useIConfirm(): {
    show: (data: IConfirmData) => Promise<any>;
    information: (title: string, description: string) => Promise<boolean>;
    success: (title: string, description: string) => Promise<boolean>;
    warning: (title: string, description: string, reason?: boolean) => Promise<any>;
    danger: (title: string, description: string, reason?: boolean) => Promise<any>;
};
/**
 * Optional variant of `useIConfirm`: returns null when no dialog host is
 * mounted, so a component can render and fall back to its non-confirm path
 * when used outside an `<IDialogProvider>`.
 */
declare function useOptionalIConfirm(): {
    show: (data: IConfirmData) => Promise<unknown>;
    information: (title: string, description: string) => Promise<boolean>;
    success: (title: string, description: string) => Promise<boolean>;
    warning: (title: string, description: string, reason?: boolean) => Promise<unknown>;
    danger: (title: string, description: string, reason?: boolean) => Promise<unknown>;
};

type IEmptyStateKind = 'empty' | 'search' | 'filter' | 'search-filter' | 'prerequisite';
type IEmptyStateDensity = 'default' | 'compact';
interface IEmptyStateConfig {
    kind?: IEmptyStateKind;
    title?: string;
    description?: string;
    icon?: string;
    density?: IEmptyStateDensity;
}
interface IEmptyStateProps extends IEmptyStateConfig, Omit<HTMLAttributes<HTMLElement>, 'title'> {
    children?: ReactNode;
}
declare function IEmptyState({ kind, title, description, icon, density, children, className, ...rest }: IEmptyStateProps): React$1.JSX.Element;

declare const I_EMPTY_STATE_PRESETS: Record<IEmptyStateKind, {
    title: string;
    description: string;
    icon: string;
}>;

/** Built-in error presentations available to consumers. */
type IErrorPageKind = 'not-found' | 'unauthorized' | 'forbidden' | 'server-error' | 'service-unavailable' | 'application-access-denied' | 'timeout' | 'custom';
/** Controls whether the error is contained by a section or fills the viewport. */
type IErrorPageMode = 'contained' | 'fullpage';
/** Built-in recovery actions reported by the error page. */
type IErrorPageAction = 'home' | 'logout' | 'retry';
/** Default content and visual treatment for each error kind. */
declare const I_ERROR_PAGE_PRESETS: Record<IErrorPageKind, {
    title: string;
    description: string;
    icon: string;
    code: string;
}>;
/** Labels, icons, and button variants for built-in recovery actions. */
declare const I_ERROR_PAGE_ACTIONS: {
    readonly home: {
        readonly label: "Back to Home";
        readonly icon: "fa-solid fa-house";
        readonly variant: "primary";
    };
    readonly logout: {
        readonly label: "Logout";
        readonly icon: "fa-solid fa-right-from-bracket";
        readonly variant: "danger";
    };
    readonly retry: {
        readonly label: "Retry";
        readonly icon: "sync";
        readonly variant: "primary";
    };
};
/** Default support address displayed when a consumer does not provide one. */
declare const I_ERROR_PAGE_SUPPORT_EMAIL = "it.helpdesk@paramountenterprise.co.id";

/** Configuration and content accepted by the shared error-page component. */
type IErrorPageProps = HTMLAttributes<HTMLDivElement> & {
    /** Selects the default title, description, icon, and status code. */
    kind?: IErrorPageKind;
    /** Selects a section-contained or viewport-filling presentation. */
    mode?: IErrorPageMode;
    /** Overrides the preset description. */
    description?: string;
    /** Overrides the preset icon class. */
    icon?: string;
    /** Overrides the preset status code. */
    code?: string;
    /** Support address to display, or an empty string to hide support contact. */
    supportEmail?: string;
    /** Built-in recovery buttons to render in the supplied order. */
    actions?: readonly IErrorPageAction[];
    /** Reports a built-in action without performing navigation. */
    onAction?: (action: IErrorPageAction) => void;
    /** Additional controls rendered after the built-in actions. */
    customActions?: ReactNode;
};
/** Renders a preset or consumer-defined error state with optional recovery actions. */
declare function IErrorPage({ kind, mode, title, description, icon, code, supportEmail, actions, onAction, children, customActions, className, ...rest }: IErrorPageProps): ReactElement;

/**
 * IGrid (React)
 * - Renders tags similar to Angular version:
 *   i-grid, i-grid-viewport, i-grid-header-row, i-grid-header-cell, i-grid-cell, i-grid-row, etc.
 *
 * IMPORTANT:
 * - Uses your React IButton (not native button)
 * - Custom tags are just semantic/styling hooks (not Web Components)
 * - Column config components behave like Angular: sortable/resizable/freeze are OPTIONAL with defaults
 *
 * Version: 1.24.0-ish parity (group header + tree + selection + expandable rows + paginator)
 *
 * ✅ Updated (Angular-close frozen/z-index/sticky logic):
 * - HeaderCell/Cell behave like Angular IGridHeaderCell/IGridCell:
 *   - If `col` exists, frozen/stickyLeft/zIndex are derived internally via grid helpers.
 *   - Call-sites no longer manually compute frozen props for normal columns.
 * - Special “expand/selection/number” columns still pass explicit stickyLeft like Angular template does.
 *
 * ✅ FIXED (Angular-close column order with ColumnGroup):
 * - Column parsing now preserves the exact JSX order:
 *   <IGridColumn/> , <IGridColumnGroup/> , <IGridCustomColumn/> ... in-place
 * - No more “collect direct columns first, then groups later” (which caused your order flip).
 */

type IGridSelectionMode = false | 'single' | 'multiple';
type IGridSetSelectedOptions = {
    /** Include disabled rows in programmatic selection. Hidden rows remain excluded. */
    includeDisabled?: boolean;
};
type IGridSelectionChange<T = any> = {
    selected: T[];
    lastChanged: T | null;
};
type IGridColumnWidth = number | 'fill';
type IGridColumnLike<T = any> = {
    fieldName?: string;
    title: string;
    sortable: boolean;
    resizable: boolean;
    freeze: boolean;
    width?: IGridColumnWidth;
    minWidth?: number;
    headerDef?: (col: IGridColumnLike<T>) => ReactNode;
    cellDef?: ((row: T) => ReactNode) | ((row: T, ctx: {
        row: T;
        index: number;
        column: IGridColumnLike<T>;
    }) => ReactNode);
    isAuto?: boolean;
};
type IGridHeaderItem<T = any> = {
    kind: 'col';
    col: IGridColumnLike<T>;
} | {
    kind: 'group';
    title: string;
    columns: IGridColumnLike<T>[];
};
type ISortDirection = 'asc' | 'desc' | '';
type ISortState = {
    active: string;
    direction: ISortDirection;
};
type ISortConfig = ISortState | ISortState[] | null;
type IGridFilter = string | {
    recursive: true;
    text: string;
    key?: string;
};
type IGridPaginatorInput = false | {
    pageIndex?: number;
    pageSize?: number;
    pageSizeOptions?: number[];
};
type IGridServerPage = {
    pageIndex: number;
    pageSize: number;
};
/**
 * Delegates individual grid operations to a server. Operations without a
 * callback retain their current client-side behavior, enabling mixed modes.
 */
type IGridServerSideConfig = {
    totalRowCount: number;
    onSortChange?: (sort: ISortState[]) => void;
    onPageChange?: (page: IGridServerPage) => void;
    onFilterChange?: (filter: string) => void;
};
/**
 * NOTE:
 * No generic here because it's unused (fixes "T is declared but never read")
 * If you later want column-specific typed filter/sort accessors,
 * you can add generic usages in this config.
 */
type IGridDataSourceConfig = {
    sort?: ISortConfig;
    filter?: IGridFilter;
    /**
     * paginator:
     * - false → disabled
     * - undefined/missing → enabled with defaults
     * - { pageIndex?, pageSize?, pageSizeOptions? } → enabled + overridden
     */
    paginator?: IGridPaginatorInput;
    serverSide?: IGridServerSideConfig;
};
type Listener<T> = (rows: T[]) => void;
/** ✅ Sorting accessor must be comparable */
type IGridSortAccessor<T> = (data: T, columnId: string) => string | number;
declare class IGridDataSource<T = unknown> {
    private _rawData;
    private _filteredLength;
    private _filter;
    private _recursive;
    private _childrenKey;
    private _sort;
    private _paginatorEnabled;
    private _pageIndex;
    private _pageSize;
    private _pageSizeOptions;
    private _serverSide;
    private _serverSortListeners;
    private _serverPageListeners;
    private _serverFilterListeners;
    private _listeners;
    constructor(initialData?: T[], config?: IGridDataSourceConfig);
    private _applyPaginatorConfig;
    get paginatorEnabled(): boolean;
    get pageIndex(): number;
    get pageSize(): number;
    get pageSizeOptions(): number[];
    set paginator(state: {
        pageIndex: number;
        pageSize: number;
    } | null);
    get paginator(): {
        pageIndex: number;
        pageSize: number;
    } | null;
    get data(): T[];
    set data(value: T[]);
    get filteredLength(): number;
    get length(): number;
    get serverSide(): IGridServerSideConfig | null;
    set serverSide(config: IGridServerSideConfig | null);
    /** Push a server response and synchronize its pagination metadata. */
    setData(rows: T[], options?: {
        total?: number;
        pageIndex?: number;
        pageSize?: number;
    }): void;
    /** Subscribe to grid-level server delegation outputs. */
    subscribeServerSort(listener: (sort: ISortState[]) => void): () => void;
    subscribeServerPage(listener: (page: IGridServerPage) => void): () => void;
    subscribeServerFilter(listener: (filter: string) => void): () => void;
    /**
     * Smart filter:
     * - string: normal flat filtering
     * - { recursive: true, text, key? }: recursive tree filtering
     */
    set filter(value: IGridFilter | null | undefined);
    /**
     * Returns the current normalized filter text.
     * (Always plain string, lowercased & trimmed.)
     */
    get filter(): string;
    get sort(): ISortState[] | null;
    set sort(value: ISortConfig);
    filterPredicate: (data: T, filter: string) => boolean;
    /**
     * ✅ must always return comparable primitive (string|number)
     * Normalize:
     * - non-record → ''
     * - null/undefined → ''
     * - string/number → itself
     * - everything else → String(value)
     */
    sortAccessor: IGridSortAccessor<T>;
    connect(listener: Listener<T>): () => void;
    disconnect(): void;
    private _delegatesSort;
    private _delegatesPage;
    private _delegatesFilter;
    private _notifyOrEmitFilter;
    /** Basic row match using public filterPredicate */
    private _rowMatchesFilter;
    private _filterRecursiveArray;
    private _filterRecursiveNode;
    private _normalizeSort;
    private _computeRendered;
    private _emit;
}
type IGridColumnProps<T> = {
    fieldName: string;
    title?: string;
    width?: IGridColumnWidth;
    minWidth?: number;
    freeze?: boolean;
    sortable?: boolean;
    resizable?: boolean;
    headerDef?: (col: IGridColumnLike<T>) => ReactNode;
    cellDef?: ((row: T) => ReactNode) | ((row: T, ctx: {
        row: T;
        index: number;
        column: IGridColumnLike<T>;
    }) => ReactNode);
};
declare function IGridColumn<T>(_props: IGridColumnProps<T>): any;
type IGridCustomColumnProps<T> = {
    title?: string;
    width?: IGridColumnWidth;
    minWidth?: number;
    freeze?: boolean;
    sortable?: boolean;
    resizable?: boolean;
    headerDef?: (col: IGridColumnLike<T>) => ReactNode;
    cellDef?: ((row: T) => ReactNode) | ((row: T, ctx: {
        row: T;
        index: number;
        column: IGridColumnLike<T>;
    }) => ReactNode);
};
declare function IGridCustomColumn<T>(_props: IGridCustomColumnProps<T>): any;
type IGridColumnGroupProps = {
    title: string;
    children: ReactNode;
};
declare function IGridColumnGroup(_props: IGridColumnGroupProps): any;
type IGridExpandableRowRenderCtx<T> = {
    row: T;
    index: number;
};
type IGridExpandableRowProps<T> = {
    expandSingle?: boolean;
    /** Angular alias */
    iRowDefExpandSingle?: boolean;
    render: (row: T, ctx: IGridExpandableRowRenderCtx<T>) => ReactNode;
};
declare function IGridExpandableRow<T>(_props: IGridExpandableRowProps<T>): any;
type IGridProps<T> = {
    dataSource: IGridDataSource<T> | T[];
    emptyState?: IEmptyStateConfig;
    renderEmptyState?: (state: IEmptyStateConfig) => ReactNode;
    className?: string;
    style?: React__default.CSSProperties;
    selectionMode?: IGridSelectionMode;
    selectionRowHidden?: (row: T) => boolean;
    selectionRowDisabled?: (row: T) => boolean;
    /** Checked indicator for disabled checkboxes; does not add rows to the selection. */
    selectionRowChecked?: (row: T) => boolean;
    tree?: string | boolean | null;
    treeIndent?: number;
    treeColumn?: string;
    treeInitialExpandLevel?: number | null;
    showNumberColumn?: boolean;
    sortMode?: 'multi' | 'single';
    onSelectionChange?: (e: IGridSelectionChange<T>) => void;
    onRowClick?: (row: T) => void;
    onRowExpandChange?: (e: {
        row: T;
        expanded: boolean;
    }) => void;
    onExpandedRowsChange?: (rows: T[]) => void;
    /** Alternative React callback wiring for server-side data sources. */
    onServerSortChange?: (sort: ISortState[]) => void;
    onServerPageChange?: (page: IGridServerPage) => void;
    onServerFilterChange?: (filter: string) => void;
    children?: ReactNode;
    /**
     * If you want React-side highlighting (instead of Angular pipe),
     * pass a function; otherwise plain text will render.
     */
    highlightSearch?: (text: string, filter: string) => ReactNode;
    rowKey?: (row: T, index: number) => string | number;
    /** Angular alias */
    trackBy?: (row: T, index: number) => string | number;
};
type IGridHandle<T> = {
    /** Replaces selection atomically. Disabled rows require explicit includeDisabled. */
    setSelected: (rows: T[], options?: IGridSetSelectedOptions) => void;
    getSelected: () => T[];
};
declare const IGrid: <T>(props: IGridProps<T> & {
    ref?: React__default.ForwardedRef<IGridHandle<T>>;
}) => React__default.ReactElement;

/**
 * IPaginator (React)
 * Matches Angular behavior:
 * - page size buttons
 * - numeric pages with ellipsis
 * - emits pageChange with { pageIndex, pageSize }
 */
type IPaginatorState = {
    pageIndex: number;
    pageSize: number;
};
type IPaginatorProps = {
    length: number;
    pageIndex: number;
    pageSize: number;
    pageSizeOptions: number[];
    onPageChange: (state: IPaginatorState) => void;
};
declare function IPaginator(props: IPaginatorProps): React$1.JSX.Element;

interface IHighlightSearchProps {
    value?: string | number | null;
    search?: string;
}
declare function IHighlightSearch({ value, search, }: IHighlightSearchProps): React$1.JSX.Element;

interface IHighlightSearchPart {
    text: string;
    matched: boolean;
}
declare function highlightSearchParts(value: string | number | null | undefined, search: string): IHighlightSearchPart[];

type ISnackbarPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
type ISnackbarDismissReason = 'timeout' | 'close' | 'action' | 'escape' | 'programmatic';
interface ISnackbarOptions {
    id?: string;
    title?: string;
    variant?: IBannerVariant;
    position?: ISnackbarPosition;
    durationMs?: number;
    prefixIcon?: string;
    suffixIcon?: string;
    closable?: boolean;
    closeLabel?: string;
    actionLabel?: string;
    actionDisabled?: boolean;
    actionLoading?: boolean;
    dismissOnAction?: boolean;
    dismissOnEscape?: boolean;
    pauseOnHover?: boolean;
    pauseOnFocus?: boolean;
    pauseOnHidden?: boolean;
    maxWidth?: string;
    onAction?: () => void;
}
type ISnackbarChanges = Partial<Omit<ISnackbarOptions, 'id'>> & {
    message?: string;
};
type ISnackbarDefaults = {
    maxVisible?: number;
};
type SnackbarRuntimeOptions = ISnackbarOptions & {
    id: string;
    scope: object;
    maxVisible?: number;
};

/** Presentation models shared by the bell, drawer, and snackbar. */
type INotificationEntry = {
    notificationId: string;
    moduleId: string;
    moduleName: string;
    title: string;
    description: string;
    link: string | null;
    isDismissable: boolean;
    groupCount: number;
    latestDate: string;
    icon?: string;
    color?: string;
};
type INotificationSnackbarMessage = {
    key: number;
    newCount?: number;
    title: string;
    moduleName?: string;
    item?: INotificationEntry;
};
type INotificationSnackbarOptions = Pick<ISnackbarOptions, 'id' | 'position' | 'durationMs' | 'prefixIcon' | 'suffixIcon' | 'closable' | 'closeLabel' | 'dismissOnEscape' | 'pauseOnHover' | 'pauseOnFocus' | 'pauseOnHidden' | 'maxWidth'>;
/** Controlled presentation state. Data and navigation belong to the consumer. */
type INotificationState = {
    unreadCount: number;
    open?: boolean;
    items?: readonly INotificationEntry[];
    loading?: boolean;
    hasLoaded?: boolean;
    loadingMore?: boolean;
    readingId?: string | null;
    hasMore?: boolean;
    error?: string | null;
    loadMoreError?: string | null;
    actionError?: string | null;
    snackbar?: INotificationSnackbarMessage | null;
    snackbarOptions?: INotificationSnackbarOptions;
};
type INotificationAction = {
    type: 'toggle';
} | {
    type: 'close';
} | {
    type: 'open-all';
} | {
    type: 'open-drawer';
} | {
    type: 'open-item';
    item: INotificationEntry;
} | {
    type: 'load-more';
} | {
    type: 'retry';
} | {
    type: 'retry-read';
} | {
    type: 'dismiss-snackbar';
};

type INotificationProps = {
    state?: INotificationState | null;
    onAction?: (action: INotificationAction) => void;
};
/** Controlled notification UI; consumers own data and navigation. */
declare function INotification({ state, onAction }: INotificationProps): React$1.JSX.Element;

type INotificationBellProps = {
    unreadCount?: number;
    expanded?: boolean;
    onToggleRequested?: () => void;
};
declare function INotificationBell({ unreadCount, expanded, onToggleRequested, }: INotificationBellProps): React$1.JSX.Element;

type INotificationDrawerProps = Omit<INotificationState, 'open' | 'snackbar' | 'unreadCount'> & {
    unreadCount?: number;
    onCloseRequested?: () => void;
    onOpenAllRequested?: () => void;
    onItemOpened?: (item: INotificationEntry) => void;
    onMoreRequested?: () => void;
    onRetryRequested?: () => void;
    onReadRetryRequested?: () => void;
};
declare function INotificationDrawer({ items, unreadCount, loading, hasLoaded, loadingMore, readingId, hasMore, error, loadMoreError, actionError, onCloseRequested, onOpenAllRequested, onItemOpened, onMoreRequested, onRetryRequested, onReadRetryRequested, }: INotificationDrawerProps): React$1.JSX.Element;

type INotificationItemProps = {
    item: INotificationEntry;
    busy?: boolean;
    onOpenRequested?: (item: INotificationEntry) => void;
};
declare function INotificationItem({ item, busy, onOpenRequested, }: INotificationItemProps): React$1.JSX.Element;

declare function truncateNotificationText(value: string): string;
declare function notificationDate(value: string, now?: Date): string;

type INotificationSnackbarProps = {
    message: INotificationSnackbarMessage;
    options?: INotificationState['snackbarOptions'];
    onDismissRequested?: () => void;
    onOpenRequested?: () => void;
};
declare function INotificationSnackbar({ message, options, onDismissRequested, onOpenRequested, }: INotificationSnackbarProps): React$1.JSX.Element;

type IHStateAdapter = {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
};
type IHStateStorage = 'temporary' | 'session' | 'local' | (string & {});
type IHStateNamespaceOptions = {
    storage?: IHStateStorage;
};
type IHStateError = {
    namespace: string;
    operation: 'read' | 'write' | 'remove';
    message: string;
};
type IHStateApi = {
    registerNamespace(namespace: string, options?: IHStateNamespaceOptions): void;
    get<T>(namespace: string, key: string, fallback: T): T;
    set<T>(namespace: string, key: string, value: T): void;
    update<T>(namespace: string, key: string, fallback: T, update: (value: T) => T): void;
    remove(namespace: string, key: string): void;
    clearNamespace(namespace: string): void;
    getError(namespace: string): IHStateError | null;
    subscribe(listener: () => void): () => void;
    getVersion(): number;
    readonly selection: IHSelectionApi;
};
/** One synchronous state owner per host application. */
declare class IHStateOwner implements IHStateApi {
    private readonly namespaces;
    private readonly adapters;
    private readonly listeners;
    private version;
    private identity;
    private identified;
    readonly selection: IHSelection;
    private readonly prefix;
    constructor(prefix?: string, adapters?: Record<string, IHStateAdapter>);
    readonly subscribe: (listener: () => void) => (() => void);
    readonly getVersion: () => number;
    registerNamespace(namespace: string, options?: IHStateNamespaceOptions): void;
    private entry;
    get<T>(namespace: string, key: string, fallback: T): T;
    set<T>(namespace: string, key: string, value: T): void;
    update<T>(namespace: string, key: string, fallback: T, update: (value: T) => T): void;
    remove(namespace: string, key: string): void;
    clearNamespace(namespace: string): void;
    getError(namespace: string): IHStateError | null;
    /** Cold starts restore the same identity; identity transitions discard both contexts. */
    setIdentity(identity: string | null): void;
    private storageKey;
    private indexKey;
    private persist;
    private readIndex;
    private purge;
    private recordError;
    private emit;
}
type IHSelectionStatus = 'idle' | 'loading' | 'ready' | 'error';
type IHSelectionSnapshot = {
    companyId: string | null;
    projectKey: string | null;
    menuCode: string | null;
    companyStatus: IHSelectionStatus;
    projectStatus: IHSelectionStatus;
    error: string | null;
    revision: number;
};
type IHProjectValidation = {
    revision: number;
    request: number;
    companyId: string | null;
};
/** Coordinates candidate selections and rejects results from previous contexts. */
declare class IHSelection {
    private value;
    private readonly listeners;
    private request;
    private companies;
    private projects;
    private readonly state;
    constructor(state: IHStateApi);
    readonly subscribe: (listener: () => void) => (() => void);
    readonly getSnapshot: () => IHSelectionSnapshot;
    private sync;
    activateMenu(menuCode: string | null): void;
    validateCompanies(menuCode: string | null, ids: readonly string[], status: IHSelectionStatus, error?: string | null): void;
    setCompany(companyId: string | null): boolean;
    beginProjects(): IHProjectValidation;
    resolveProjects(token: IHProjectValidation, keys: readonly string[]): boolean;
    rejectProjects(token: IHProjectValidation, message: string): boolean;
    setProject(projectKey: string | null): boolean;
    private current;
    private write;
    private publish;
}
type IHSelectionApi = Pick<IHSelection, 'subscribe' | 'getSnapshot' | 'activateMenu' | 'validateCompanies' | 'setCompany' | 'beginProjects' | 'resolveProjects' | 'rejectProjects' | 'setProject'>;

type IBreadcrumbItem = {
    label: string;
    url?: string;
};
type IHostRouteMetadata = {
    title: string | null;
    breadcrumbs: IBreadcrumbItem[] | null;
    denied?: boolean;
};
type IHostApi = {
    state?: IHStateApi;
    navigate: (url: string) => void | Promise<void>;
    setTitle: (title: string | null) => void;
    setBreadcrumbs: (items: IBreadcrumbItem[] | null) => void;
    setRemoteTitle?: (title: string | null) => void;
    setRemoteBreadcrumbs?: (items: IBreadcrumbItem[] | null) => void;
    clearRemote?: () => void;
    /** Publishes route metadata without replacing explicit UI overrides. */
    setRouteMetadata?: (metadata: IHostRouteMetadata) => void;
};
type IMenuApplication = {
    id: string;
    code: string;
    name: string;
    url?: string | null;
    version?: string | null;
};
type IMenuCompany = {
    id: string;
    code: string;
    name: string;
};
type IMenuOpenIn = 'CURRENT_TAB' | 'NEW_TAB' | 'NEW_WINDOW';
type IMenuFavoriteToggleEvent = {
    id: string | number;
    isFavorite: boolean;
};
/**
 * Emitted by `IHSidebar` after the user drag-drops a favorite into a new
 * position. Carries the ordered favorite menu ids so the host app can persist
 * the new display order via the favorites reorder API.
 */
type IMenuFavoriteReorderEvent = {
    /** Favorite menu ids in their new display order (top to bottom). */
    menuIds: (string | number)[];
};
/**
 * Sidebar menu node.
 *
 * Supports two shapes:
 * - Legacy: numeric `menuId`, `menuName`, `menuTypeId` (2 = module, 3 = group /
 *   item), `child`, `level`, `visibility`, `openInNewTab` / `reload`.
 * - Modern (contract-aligned, optional): UUID `id`, `name`, `type`
 *   ('group' | 'item' | 'function'), `children`, `openIn`, `application`,
 *   `companies`, `isFavorite`. Sidebar normalizes modern nodes into the
 *   legacy shape on ingestion; the modern extras are preserved for pin /
 *   favorites / application-grouping rendering.
 */
type IMenu = {
    id?: string;
    name?: string;
    type?: 'group' | 'item' | 'function';
    children?: IMenu[];
    openIn?: IMenuOpenIn | null;
    application?: IMenuApplication | null;
    companies?: IMenuCompany[];
    isFavorite?: boolean;
    /** Backend menu code — used by menu-mode permission checks. */
    menuCode?: string | null;
    menuId?: number;
    menuName?: string;
    menuTypeId?: number;
    parentId?: number;
    sequence?: number;
    child?: IMenu[];
    level?: number;
    visibility?: string;
    selected?: boolean;
    /**
     * Open route using href + target="_blank".
     */
    openInNewTab?: boolean;
    /**
     * Force route to use href instead of routerLink.
     */
    reload?: boolean;
    route?: string | null;
    icon?: string | null;
};
type IUser = {
    employeeCode: string;
    fullName: string;
    userImagePath: string;
};

declare function IHContent(props: {
    notification?: INotificationState | null;
    onNotificationAction?: (action: INotificationAction) => void;
    title?: string | null;
    breadcrumbs?: IBreadcrumbItem[] | null;
    onSidebarToggled?: (visible: boolean) => void;
    defaultSidebarVisible?: boolean;
    onNavigate?: (url: string) => void;
    /** Current boot loading state - consumed by parent apps to render their own loader. */
    loading?: boolean;
    /** Invoked whenever the boot loading state changes. */
    onLoadingChange?: (loading: boolean) => void;
}): React__default.JSX.Element;
/**
 * IHContentLayout
 * - Reads title/breadcrumbs from Host UI context
 * - Uses hostApi.navigate when available (MF host mode),
 * otherwise IHContent falls back to react-router navigate()
 */
declare function IHContentLayout(props: {
    notification?: INotificationState | null;
    onNotificationAction?: (action: INotificationAction) => void;
    onLoadingChange?: (loading: boolean) => void;
}): React__default.JSX.Element;

/**
 * Default Personal Profile URL opened from the sidebar user dropdown. Consumer
 * apps override it via the `personalProfileUrl` prop (per environment).
 */
declare const DEFAULT_PERSONAL_PROFILE_URL = "https://account-dev.paramountenterprise.co.id/personal-profile";

type MenuExpansionChange = {
    menu: IMenu;
    expanded: boolean;
};

type IHMenuProps = {
    menu?: IMenu;
    filter: string;
    selectedMenuId: string | number | null;
    onToggleGroup: (menuId: string | number) => void;
    onExpansionChange?: (event: MenuExpansionChange) => void;
    collapsible?: boolean;
    favoriteMode?: boolean;
    /** Render leaf rows draggable (used by the Favorites section for reorder). */
    dragEnabled?: boolean;
    /** Nesting depth from the sidebar root (0 = top level) - drives indentation + the top-level "no group icon" rule. */
    depth?: number;
    /** Render the owning application name next to leaf labels (used by the Favorites section). */
    showApplication?: boolean;
    /** Per-menu-key ancestor path labels (sidebar Favorites section) - rendered instead of the application name when present. */
    pathByKey?: Record<string, string | undefined>;
    onFavoriteToggle?: (event: IMenuFavoriteToggleEvent) => void;
};
declare const IHMenu: React__default.NamedExoticComponent<IHMenuProps>;

declare function HostShell(props: {
    children: React__default.ReactNode;
    state?: IHStateApi;
}): React__default.JSX.Element;

type IHSidebarProps = {
    user?: IUser | null;
    menus: IMenu[];
    visible?: boolean;
    /** Enable pointer and keyboard resizing with a persistent width preference. */
    resizable?: boolean;
    minWidth?: number;
    maxWidth?: number;
    /** Set to null to keep the width in memory only. */
    widthStorageKey?: string | null;
    /** Root expansion preferences are shared per origin; null disables persistence. */
    menuStateStorageKey?: string | null;
    /** Called after a completed pointer or keyboard width change, in pixels. */
    onWidthChange?: (width: number) => void;
    impersonating?: boolean;
    footerText?: string;
    /** Enable collapsible module headers (chevron + click-to-collapse). */
    collapsible?: boolean;
    /** Enable the favorites section + per-row star toggles. */
    favoriteMode?: boolean;
    /** Favorite menus (modern shape) rendered in the pinned section at the top. */
    favorites?: IMenu[];
    /** Personal Profile page URL opened in a new tab from the sidebar user dropdown. */
    personalProfileUrl?: string;
    onFavoriteToggle?: (event: IMenuFavoriteToggleEvent) => void;
    onFavoriteReorder?: (event: IMenuFavoriteReorderEvent) => void;
};
declare function IHSidebar(props: IHSidebarProps): React__default.JSX.Element;

declare function IHostApiProvider(props: {
    hostApi: IHostApi;
    children: React__default.ReactNode;
}): React__default.JSX.Element;
declare function useHostApi(): IHostApi;
/** For components like IRouter (won’t crash standalone mode) */
declare function useHostApiOptional(): IHostApi | null;

type IHostUiState = {
    title: string | null;
    breadcrumbs: IBreadcrumbItem[] | null;
    setTitle: (title: string | null) => void;
    setBreadcrumbs: (items: IBreadcrumbItem[] | null) => void;
    setRemoteTitle: (title: string | null) => void;
    setRemoteBreadcrumbs: (items: IBreadcrumbItem[] | null) => void;
    clearRemote: () => void;
    clear: () => void;
    setRouteMetadata: (metadata: IHostRouteMetadata) => void;
    setRemoteRouteMetadata: (metadata: IHostRouteMetadata) => void;
};
declare function IHostUiProvider(props: {
    children: React__default.ReactNode;
}): React__default.JSX.Element;
declare function useHostUi(): IHostUiState;

declare function getMenuRoute(menu: IMenu | null | undefined): string | null;
/**
 * Very intentionally simple:
 * If route starts with "http", never use SPA navigation.
 */
declare function isHttpRoute(route: string | null | undefined): boolean;
/**
 * Node key used for tracking and selection — prefers the modern UUID `id`,
 * falls back to the legacy numeric `menuId`.
 */
declare function getMenuKey(menu: IMenu | null | undefined): string | number | null;
/** Display label — prefers the modern `name`, falls back to legacy `menuName`. */
declare function getMenuLabel(menu: IMenu | null | undefined): string;
/** Children — prefers the modern `children`, falls back to legacy `child`. */
declare function getMenuChildren(menu: IMenu | null | undefined): IMenu[];
declare function hasMenuChildren(menu: IMenu | null | undefined): boolean;
/**
 * Walks a menu tree (roots -> children) looking for the node whose key matches
 * `targetKey`, returning the chain from the matching root down to that node.
 * Used to resolve a favorite leaf's ancestor path from the sidebar menu tree.
 */
declare function collectMenuChain(menus: IMenu[] | null | undefined, targetKey: string): IMenu[] | null;
/**
 * Builds a per-menu-key ancestor path label map for the sidebar Favorites
 * section. The label is the chain of ancestor NAMES (excluding the leaf itself)
 * joined by "> ", resolved from the full menu tree - never from the item's
 * route, since route and tree position can differ. A favorite that is not
 * found in the tree maps to `undefined` (callers fall back to the app label);
 * a root-level favorite (no ancestors) maps to an empty string.
 */
declare function buildFavoritePathMap(menus: IMenu[] | null | undefined, favorites: IMenu[] | null | undefined): Record<string, string | undefined>;
/** True for a legacy top-level module header (menuTypeId === 2). */
declare function isModuleMenu(menu: IMenu | null | undefined): boolean;
/** True for a structural group/module node (non-navigable container). */
declare function isGroupNode(menu: IMenu | null | undefined): boolean;
/** True for a navigable leaf node (item / function / legacy leaf menu). */
declare function isLeafItem(menu: IMenu | null | undefined): boolean;
declare function isNewTabMenu(menu: IMenu | null | undefined): boolean;
declare function isReloadMenu(menu: IMenu | null | undefined): boolean;
declare function isSpaMenu(menu: IMenu | null | undefined): boolean;
/**
 * Converts modern (contract-aligned) menu nodes into the legacy `IMenu` shape
 * that `IHMenu` renders. Modern extras (`id`, `isFavorite`, `application`,
 * `companies`, `openIn`, `route`, `icon`) are preserved for pin / favorites /
 * application-grouping rendering. Explicit group types are retained even when
 * children are empty. Legacy nodes pass through untouched.
 */
declare function normalizeMenuTree(menus: IMenu[] | null | undefined): IMenu[];
/** Finds the deepest segment-aligned menu route, preserving structural ancestors. */
declare function findBreadcrumbMenuChain(menus: readonly IMenu[], path: string, baseHref?: string): IMenu[];

type IRouteComponent = React__default.ComponentType<unknown>;
type ILoadComponent = () => Promise<IRouteComponent>;
type IRoute = {
    path?: string;
    index?: boolean;
    redirectTo?: string;
    title?: string;
    /** Override the label, or hide this level while retaining its title. */
    breadcrumb?: string | false;
    /** Marks the boundary between the host trail and remote route labels. */
    remoteMount?: boolean;
    /** Explicit host trail; otherwise resolved from menus or parent routes. */
    hostBreadcrumbs?: IBreadcrumbItem[];
    element?: React__default.ReactNode;
    loadComponent?: ILoadComponent;
    children?: IRoutes;
};
type IRoutes = IRoute[];

type IRouterProps = {
    routes: IRoutes;
    loading?: React__default.ReactNode;
    notFound?: React__default.ReactNode;
    menus?: readonly IMenu[];
};
declare function IRouter(props: IRouterProps): React__default.JSX.Element;

/** Creates a bridge for one active remote without replacing host metadata. */
declare function useRemoteHostApi(): IHostApi;

type IImageCropperExportOptions = {
    mimeType?: 'image/png' | 'image/jpeg';
    quality?: number;
};
type IImageCropperResult = {
    blob: Blob;
    dataUrl: string;
    mimeType: string;
    width: number;
    height: number;
};
type IImageCropRect = {
    srcX: number;
    srcY: number;
    srcW: number;
    srcH: number;
};

interface IImageCropperHandle {
    exportImage: (options?: IImageCropperExportOptions) => Promise<IImageCropperResult>;
}
interface IImageCropperProps extends Omit<HTMLAttributes<HTMLElement>, 'onError'> {
    src?: string | null;
    disabled?: boolean;
    viewportSize?: number;
    shape?: 'square' | 'circle';
    minZoom?: number;
    maxZoom?: number;
    alt?: string;
    zoomLabel?: string;
    panLabel?: string;
    onReady?: () => void;
    onError?: (error: Error) => void;
}
declare const IImageCropper: React$1.ForwardRefExoticComponent<IImageCropperProps & React$1.RefAttributes<IImageCropperHandle>>;

type IInputAddonKind = 'icon' | 'text' | 'button' | 'link' | 'loading';
type IInputAddonType = {
    type: IInputAddonKind;
};
type IInputAddonLoading = {
    type: 'loading';
    visible?: boolean;
} & IInputAddonType;
type IInputAddonIcon = {
    type: 'icon';
    icon: IIconInput;
    visible?: boolean;
} & IInputAddonType;
type IInputAddonText = {
    type: 'text';
    text: string;
    visible?: boolean;
} & IInputAddonType;
type IInputAddonButton = {
    type: 'button';
    disabled?: boolean;
    icon: IIconInput;
    onClick?: () => void;
    visible?: boolean;
    variant?: IButtonVariant;
} & IInputAddonType;
type IInputAddonLink = {
    type: 'link';
    icon: IIconInput;
    href?: string;
    visible?: boolean;
    variant?: IButtonVariant;
} & IInputAddonType;
type IInputAddons = IInputAddonLoading | IInputAddonIcon | IInputAddonText | IInputAddonButton | IInputAddonLink;
type IInputMaskType = 'date' | 'integer' | 'number' | 'currency' | 'time' | 'lowercase' | 'uppercase';
type IInputMask = {
    type: IInputMaskType;
    format?: string;
};
type UseInputMaskOptions = {
    enableDefault?: boolean;
};
declare function useInputMask(inputRef: React__default.RefObject<HTMLInputElement | null>, mask: IInputMask | undefined, opts?: UseInputMaskOptions): void;
type IInputAddonProps = Omit<React__default.HTMLAttributes<HTMLElement>, 'children'> & {
    addon: IInputAddons | undefined;
};
declare function IInputAddon(props: IInputAddonProps): React__default.JSX.Element;
type IInputProps = Omit<React__default.InputHTMLAttributes<HTMLInputElement>, 'children' | 'value' | 'defaultValue' | 'readOnly' | 'prepend'> & {
    type?: string;
    placeholder?: string;
    autocomplete?: string;
    readonly?: boolean;
    invalid?: boolean;
    disabled?: boolean;
    mask?: IInputMask;
    /**
     * Applies today's date/current time to an initially empty date/time mask.
     * Defaults to `true`; composite controls such as `IDatepicker` disable it.
     */
    autoDefault?: boolean;
    prepend?: IInputAddons | IInputAddons[];
    append?: IInputAddons | IInputAddons[] | IInputAddonLoading;
    value?: string | null;
    inputRef?: React__default.MutableRefObject<HTMLInputElement | null>;
};
declare const IInput: React__default.ForwardRefExoticComponent<Omit<React__default.InputHTMLAttributes<HTMLInputElement>, "children" | "defaultValue" | "value" | "readOnly" | "prepend"> & {
    type?: string;
    placeholder?: string;
    autocomplete?: string;
    readonly?: boolean;
    invalid?: boolean;
    disabled?: boolean;
    mask?: IInputMask;
    /**
     * Applies today's date/current time to an initially empty date/time mask.
     * Defaults to `true`; composite controls such as `IDatepicker` disable it.
     */
    autoDefault?: boolean;
    prepend?: IInputAddons | IInputAddons[];
    append?: IInputAddons | IInputAddons[] | IInputAddonLoading;
    value?: string | null;
    inputRef?: React__default.MutableRefObject<HTMLInputElement | null>;
} & React__default.RefAttributes<HTMLInputElement>>;
type IFCInputProps = Omit<React__default.HTMLAttributes<HTMLElement>, 'children' | 'onInput' | 'onBlur'> & {
    label?: string;
    placeholder?: string;
    autocomplete?: string;
    readonly?: boolean;
    type?: string;
    mask?: IInputMask;
    prepend?: IInputProps['prepend'];
    append?: IInputProps['append'];
    value?: string | null;
    invalid?: boolean;
    errorMessage?: string | null;
    disabled?: boolean;
    required?: boolean;
    onInput?: IInputProps['onInput'];
    onBlur?: IInputProps['onBlur'];
};
declare function IFCInput(props: IFCInputProps): React__default.JSX.Element;

type ILoadErrorDensity = 'default' | 'compact' | 'inline';
interface ILoadErrorProps extends HTMLAttributes<HTMLElement> {
    message?: string | null;
    title?: string;
    density?: ILoadErrorDensity;
    contentClass?: string;
    contentStyle?: CSSProperties;
    retryDisabled?: boolean;
    retryLoading?: boolean;
    onRetry?: () => void;
}
declare function ILoadError({ message, title, density, contentClass, contentStyle, retryDisabled, retryLoading, onRetry, className, ...rest }: ILoadErrorProps): React$1.JSX.Element;

type ILoadingMode = 'inline' | 'container' | 'fullpage';
type ILoadingProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
    label?: string;
    light?: boolean;
    mode?: ILoadingMode;
};
declare function ILoading(props: ILoadingProps): React$1.JSX.Element;

type ISurfaceLayout = 'auto' | 'padded' | 'flush';
interface ILoadingRegionProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    loading?: boolean;
    error?: unknown;
    label?: string;
    contextKey?: unknown;
    initialMinHeight?: string;
    height?: string | null;
    containerClass?: string;
    contentClass?: string;
    layout?: ISurfaceLayout;
    children?: ReactNode | ((state: {
        hasLoaded: boolean;
    }) => ReactNode);
}
declare function ILoadingRegion({ loading, error, label, contextKey, initialMinHeight, height, containerClass, contentClass, layout, children, className, style, ...rest }: ILoadingRegionProps): React$1.JSX.Element;

type IPillSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg';
type IPillVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger';
type IPillProps = Omit<React__default.HTMLAttributes<HTMLElement>, 'onClick'> & {
    icon?: IIconInput;
    size?: IPillSize;
    variant?: IPillVariant;
    disabled?: boolean;
    /** show close button */
    closable?: boolean;
    /** fires when user clicks the pill body (not the close button) */
    onClick?: (e: React__default.MouseEvent<HTMLElement>) => void;
    /** fires when user clicks close button */
    onClose?: (e: React__default.MouseEvent<HTMLButtonElement>) => void;
};
declare function IPill({ icon, size, variant, disabled, closable, className, children, onClick, onClose, ...rest }: IPillProps): React__default.JSX.Element;

type ISectionTabBadge = boolean | '' | number | string | null | undefined;
type ISectionTabsHeight = 'wrap' | 'auto' | number | string | null | undefined;
declare function ISection(props: React__default.HTMLAttributes<HTMLElement>): React__default.JSX.Element;
declare function ISectionHeader(props: React__default.HTMLAttributes<HTMLElement>): React__default.JSX.Element;
declare function ISectionSubHeader(props: React__default.HTMLAttributes<HTMLElement>): React__default.JSX.Element;
declare function ISectionFilter(props: React__default.HTMLAttributes<HTMLElement>): React__default.JSX.Element;
declare function ISectionBody(props: React__default.HTMLAttributes<HTMLElement> & {
    layout?: ISurfaceLayout;
}): React__default.JSX.Element;
declare function ISectionFooter(props: React__default.HTMLAttributes<HTMLElement>): React__default.JSX.Element;
type ISectionTabProps = {
    title?: string;
    opened?: boolean;
    badge?: ISectionTabBadge;
    className?: string;
    contentClassName?: string;
    header?: React__default.ReactNode;
    children?: React__default.ReactNode;
};
declare function ISectionTab(_props: ISectionTabProps): any;
type ISectionTabsProps = React__default.HTMLAttributes<HTMLElement> & {
    selectedIndex?: number | null;
    onSelectedIndexChange?: (index: number) => void;
    height?: ISectionTabsHeight;
    sticky?: boolean;
    stickyTopOffset?: string;
    scrollable?: boolean;
    chevronSize?: Extract<IIconSize, 'sm' | 'md' | 'lg' | 'xl'>;
    tabMinHeight?: string;
    headerClass?: string;
    tabClass?: string;
    styleVariant?: 'default' | 'bar';
    children?: React__default.ReactNode;
};
declare function ISectionTabs(props: ISectionTabsProps): React__default.JSX.Element;

type MinMaxLengthError = {
    requiredLength: number;
    actualLength: number;
};
declare function isRecord(v: unknown): v is Record<string, unknown>;
declare function hasNumber(obj: Record<string, unknown>, key: string): obj is Record<string, unknown> & Record<string, number>;
declare function asMinMaxLengthError(err: unknown): MinMaxLengthError | null;
declare function readNumber(err: unknown, key: 'min' | 'max'): number | null;
declare const DEFAULT_ERROR_FACTORIES: Record<string, (ctx: IErrorContext) => string>;
type ResolveControlErrorMessageArgs = {
    errors: IErrors | null | undefined;
    label?: string;
    errorMessage?: IFormControlErrorMessage;
    extraFactories?: Record<string, (ctx: IErrorContext) => string>;
    control?: unknown;
};
declare function resolveControlErrorMessage({ errors, label, errorMessage, extraFactories, control, }: ResolveControlErrorMessageArgs): string | null;
declare function isControlRequired(args: {
    errors?: IErrors | null;
    errorMessage?: IFormControlErrorMessage;
}): boolean;
declare function interpolate(tpl: string, ctx: IErrorContext): string;

/**
 * ISelect + IFCSelect (React)
 * Version: 2.2.7
 *
 * Aligns with Angular i-select 2.2.7:
 * - Render options container as <i-options>
 * - Let dropdown grow from visible control width to fit option text
 * - Keep portal-to-body + fixed positioning for overflow parents
 * - Fix flicker: portal + measure + position before showing panel
 * - Fix selected long value poisoning trigger measurement on next open
 * - Keep dropdown visible if a reposition callback does not reveal it
 */

type ISelectEmptyState = string | {
    empty?: string;
    notFound?: string;
};
type ISelectChange<T = any> = {
    value: T | null;
    label: string;
};
type ISelectPanelPosition = 'top' | 'bottom' | 'left' | 'right' | 'top left' | 'top right' | 'bottom left' | 'bottom right';
type ISelectHandle = {
    focus: () => void;
};
type ISelectProps<T = any> = Omit<React__default.HTMLAttributes<HTMLElement>, 'children' | 'onChange'> & {
    placeholder?: string;
    emptyState?: ISelectEmptyState;
    disabled?: boolean;
    loading?: boolean;
    invalid?: boolean;
    /** debounce delay (ms) */
    filterDelay?: number;
    /** minimum chars before filtering (default 0, matching Angular) */
    filterMinLength?: number;
    panelPosition?: ISelectPanelPosition;
    /** portal panel to body to avoid overflow clipping (default true) */
    portalToBody?: boolean;
    /** gap between trigger and panel (px) */
    panelOffset?: number;
    /** match dropdown width to control width (default false, matching Angular) */
    matchTriggerWidth?: boolean;
    /** Array options */
    options?: T[] | null;
    /** Observable options */
    options$?: Observable<T[]> | null;
    /**
     * Label resolver:
     * - function: (row) => label
     * - string: key path (supports "a.b.c")
     */
    displayWith?: ((row: T | null) => string) | string;
    /**
     * Filter predicate:
     * Default = JSON stringify contains (case-insensitive)
     */
    filterPredicate?: (row: T, term: string) => boolean;
    /**
     * Optional option renderer (like Angular iSelectOption template)
     */
    renderOption?: (row: T) => React__default.ReactNode;
    /** Angular alias for option template */
    iSelectOption?: (row: T) => React__default.ReactNode;
    /**
     * Selected value (controlled)
     */
    value?: T | null;
    /**
     * Default selected value (uncontrolled)
     * NOTE: keep API allowing null, but we won't pass null into DOM props.
     */
    defaultValue?: T | null;
    /**
     * Event parity (Angular outputs)
     */
    onChange?: (change: ISelectChange<T>) => void;
    /** Angular alias */
    onChanged?: (change: ISelectChange<T>) => void;
    onOptionSelected?: (change: ISelectChange<T>) => void;
};
type IFCSelectHandle = {
    focus: () => void;
};
type IFCSelectProps<T = any> = Omit<React__default.HTMLAttributes<HTMLElement>, 'children' | 'onChange'> & {
    label?: string;
    placeholder?: string;
    emptyState?: ISelectEmptyState;
    options?: T[] | null;
    options$?: Observable<T[]> | null;
    displayWith?: ((row: T | null) => string) | string;
    filterDelay?: number;
    filterMinLength?: number;
    filterPredicate?: (row: T, term: string) => boolean;
    panelPosition?: ISelectPanelPosition;
    /** Angular-like error hooks */
    errors?: IErrors | null;
    errorMessage?: IFormControlErrorMessage;
    /**
     * Angular parity:
     * If submitted is provided, invalid display is gated by submitted.
     * Otherwise invalid display is gated by dirty/touched.
     */
    submitted?: boolean;
    touched?: boolean;
    dirty?: boolean;
    disabled?: boolean;
    loading?: boolean;
    /** controlled */
    value?: T | null;
    /** uncontrolled */
    defaultValue?: T | null;
    /** Event parity */
    onChange?: (change: ISelectChange<T>) => void;
    /** Angular alias */
    onChanged?: (change: ISelectChange<T>) => void;
    onOptionSelected?: (change: ISelectChange<T>) => void;
    /** pass-through */
    renderOption?: (row: T) => React__default.ReactNode;
    /** Angular alias for option template */
    iSelectOption?: (row: T) => React__default.ReactNode;
    portalToBody?: boolean;
    panelOffset?: number;
    matchTriggerWidth?: boolean;
    /**
     * Force invalid (non-form usage)
     * Note: IFCSelect already computes invalid from errors + submitted/touched/dirty.
     * This is additive (OR).
     */
    invalid?: boolean;
};
declare const ISelect: <T = any>(props: ISelectProps<T> & {
    ref?: React__default.Ref<ISelectHandle>;
}) => JSX.Element;
declare const IFCSelect: <T = any>(props: IFCSelectProps<T> & {
    ref?: React__default.Ref<IFCSelectHandle>;
}) => JSX.Element;

/**
 * Types for the current-user navigation, favorites and effective-authorization
 * data, matched to the iam-user-api user-menu service contract
 * (`GET {api.user}/me/applications/:applicationId/menus*`,
 * `GET {api.user}/me/applications/:applicationId/authorizations` and
 * `GET {api.user}/users/user`). These are the raw backend shapes; the library
 * maps them onto the UI-facing `IMenu` / `IUser` contracts via `user.mapper.ts`.
 */
/** Standard `{ meta, data }` response envelope used by the user-menu endpoints. */
type IUserMenuEnvelopeDto<T> = {
    meta: {
        timestamp: string;
    };
    data: T;
};
/** Navigation target for a menu node. */
type IMenuOpenInDto = 'CURRENT_TAB' | 'NEW_TAB' | 'NEW_WINDOW';
/** Owning application reference for a menu node. */
type IMenuApplicationDto = {
    id: string;
    code: string;
    name: string;
    url: string | null;
    version: string | null;
};
/** Effective company access for a menu node. */
type IMenuCompanyDto = {
    id: string;
    code: string;
    name: string;
};
/** Effective menu node returned by the application-scoped menus endpoint. */
type IMenuNodeDto = {
    id: string;
    name: string;
    type: 'group' | 'item';
    menuCode: string | null;
    parentId: string | null;
    route: string | null;
    icon: string | null;
    openIn: IMenuOpenInDto | null;
    sequence: number;
    application: IMenuApplicationDto;
    companies: IMenuCompanyDto[];
    isFavorite: boolean;
    children: IMenuNodeDto[];
};
/** Favorite item returned by the application-scoped menu favorites endpoint. */
type IFavoriteMenuItemDto = {
    id: string;
    name: string;
    /** User-controlled display order (1..n). */
    displayOrder: number;
    menuCode: string | null;
    route: string | null;
    icon: string | null;
    openIn: IMenuOpenInDto | null;
    application: IMenuApplicationDto;
    companies: IMenuCompanyDto[];
};
/** One entry of the reorder payload for `PUT {api.user}/me/menus/favorites`. */
type IFavoriteOrderItemDto = {
    menuId: string;
    displayOrder: number;
};
/** Current user returned by `GET {api.user}/users/user` (iam-user-api `CurrentUserDto`). */
type ICurrentUserDto = {
    userId: string;
    username: string;
    fullName: string;
    employeeCode: string | null;
    email: string;
    photoUrl: string | null;
    userType: 'internal' | 'external';
    occupationName: string | null;
    departmentName: string | null;
    enabled: boolean;
};
/**
 * Kind of effective authorization entry:
 * - `item` = navigable `MENU_ITEM`
 * - `function` = feature/action grant (`FUNCTION`)
 */
type IEffectiveAuthorizationType = 'item' | 'function';
/**
 * One entry returned by the application-scoped authorizations endpoint (iam-user-api
 * `EffectiveAuthorizationDto`). The backend already applied the full effective
 * authorization pipeline (active application mapping, roles + additional-menu
 * grants, company scope, denied menu/company) and returns ONLY entries whose
 * final decision is `allowed`, restricted to `MENU_ITEM` / `FUNCTION` menus,
 * sorted by `menuCode`.
 */
type IEffectiveAuthorizationDto = {
    menuCode: string;
    menuId: string;
    type: IEffectiveAuthorizationType;
    /**
     * Companies the grant is scoped to. Follows the menu's company scope, so a
     * `function` entry with scope `ALL` carries the full company list; an empty
     * array means the resolved company pool was empty.
     */
    companies: IMenuCompanyDto[];
};
/** Authorization data exposed to permission predicates. */
type IAuthorizationSource = {
    readonly menuCodes: readonly string[];
    readonly roles: readonly string[];
    readonly companyCodes: readonly string[];
    readonly companies: readonly IMenuCompanyDto[];
    readonly menuCompanies: Readonly<Record<string, readonly string[]>>;
};

type IFCSelectCompanyProps = Omit<IFCSelectProps<IMenuCompanyDto>, 'options' | 'options$' | 'defaultValue'> & {
    menuCode?: string | null;
    stateScope?: 'auto' | 'local';
    defaultValue?: IMenuCompanyDto | null;
};
declare const IFCSelectCompany: React$1.ForwardRefExoticComponent<Omit<IFCSelectProps<IMenuCompanyDto>, "defaultValue" | "options" | "options$"> & {
    menuCode?: string | null;
    stateScope?: "auto" | "local";
    defaultValue?: IMenuCompanyDto | null;
} & React$1.RefAttributes<ISelectHandle>>;

type ISelectCompanyProps = Omit<ISelectProps<IMenuCompanyDto>, 'options' | 'options$' | 'defaultValue'> & {
    menuCode?: string | null;
    stateScope?: 'auto' | 'local';
    defaultValue?: IMenuCompanyDto | null;
};
declare const ISelectCompany: React$1.ForwardRefExoticComponent<Omit<ISelectProps<IMenuCompanyDto>, "defaultValue" | "options" | "options$"> & {
    menuCode?: string | null;
    stateScope?: "auto" | "local";
    defaultValue?: IMenuCompanyDto | null;
} & React$1.RefAttributes<ISelectHandle>>;

interface ISnackbarProps extends Omit<ISnackbarOptions, 'onAction'> {
    message?: string | null;
    children?: ReactNode;
    resetKey?: unknown;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    onAction?: () => void;
    onAfterDismissed?: (reason: ISnackbarDismissReason) => void;
}
declare function ISnackbar({ id, message, title, children, resetKey, open, defaultOpen, variant, position, durationMs, prefixIcon, suffixIcon, closable, closeLabel, actionLabel, actionDisabled, actionLoading, dismissOnAction, dismissOnEscape, pauseOnHover, pauseOnFocus, pauseOnHidden, maxWidth, onOpenChange, onAction, onAfterDismissed, }: ISnackbarProps): React$1.ReactPortal;

declare class ISnackbarRef {
    readonly id: string;
    private readonly result;
    private resolve;
    private readonly close;
    constructor(id: string, close: () => void);
    dismiss(): void;
    afterDismissed(): Promise<ISnackbarDismissReason>;
    complete(reason: ISnackbarDismissReason): void;
}
interface ISnackbarApi {
    show(message: string, options?: ISnackbarOptions): ISnackbarRef;
    update(id: string, changes: ISnackbarChanges): void;
    dismiss(id: string): void;
    dismissAll(): void;
}
declare function ISnackbarProvider({ children, maxVisible, }: ISnackbarDefaults & {
    children?: ReactNode;
}): React$1.JSX.Element;
declare function useISnackbar(): ISnackbarApi;

type ITextAreaProps = Omit<React__default.TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'onChange' | 'readOnly'> & {
    value?: string | null;
    invalid?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    rows?: number;
    placeholder?: string;
    onChange?: (value: string) => void;
};
declare function ITextArea(props: ITextAreaProps): React__default.JSX.Element;
type IFCTextAreaProps = Omit<React__default.HTMLAttributes<HTMLElement>, 'onChange'> & {
    label?: string;
    placeholder?: string;
    readonly?: boolean;
    rows?: number;
    errorMessage?: IFormControlErrorMessage;
    value?: string | null;
    onChange?: (value: string) => void;
    /**
     * React-only adapters (Angular derives these from NgControl/FormGroupDirective):
     * Keep optional so React users can integrate with any form lib.
     */
    disabled?: boolean;
    invalid?: boolean;
    required?: boolean;
    /** maps to errorMessage[errorKey]; Angular resolves by control error keys */
    errorKey?: string;
};
declare function IFCTextArea(props: IFCTextAreaProps): React__default.JSX.Element;

type IToggleSize = 'xs' | 'sm' | 'md' | 'lg';
type IToggleProps = Omit<React__default.HTMLAttributes<HTMLElement>, 'onChange' | 'children'> & {
    /** Controlled value */
    checked?: boolean;
    /** Uncontrolled initial value */
    defaultChecked?: boolean;
    disabled?: boolean;
    /** Toggle size. Uses the matching Insight design token. */
    size?: IToggleSize;
    /** Label content: <IToggle>Label</IToggle> */
    children?: React__default.ReactNode;
    /** Put label left or right */
    labelPosition?: 'left' | 'right';
    /** Matches your convention */
    onChange?: (checked: boolean) => void;
    /** Optional: touched semantics */
    onTouched?: () => void;
};
declare function IToggle(props: IToggleProps): React__default.JSX.Element;

/** Normalized current and legacy backend error fields with extension metadata. */
type INormalizedApiError = {
    status?: number;
    errorCode?: string;
    code?: string;
    message?: string;
    revision?: number;
    detail?: string;
    title?: string;
    retryAfter?: number;
    [key: string]: unknown;
};
/** Optional synchronous catalog lookup supplied by the consumer application. */
type IApiErrorCatalogResolver = (errorCode: string, revision: number | undefined, error: INormalizedApiError) => string | null | undefined;
/** Normalize current catalog errors, legacy Problem Details, and raw transport errors. */
declare function normalizeApiError(error: unknown): INormalizedApiError;
/** Optional application-owned formatting of a normalized backend error. */
type IApiErrorDisplayFormatter = (error: INormalizedApiError) => string | null | undefined;
/** Format common field-validation dictionaries without changing the error payload. */
declare function formatApiFieldErrors(error: INormalizedApiError): string | undefined;
/** Resolve display text without changing the canonical backend error fields. */
declare function resolveApiErrorDisplayMessage(error: unknown, localFallback: string, catalogResolver?: IApiErrorCatalogResolver, formatter?: IApiErrorDisplayFormatter): string;

/**
 * Token lifespan configuration (seconds). Mirrors the platform-wide AC used by
 * iam-web: Access Token 1h, Refresh Token 2h, Max SSO Session 15h. Consumer
 * apps should reuse the exact same values as iam-web for consistency, not
 * invent their own policy.
 */
type ITokenLifespan = {
    accessTokenSeconds: number;
    refreshTokenSeconds: number;
    ssoSessionMaxSeconds: number;
};
/**
 * Relative endpoint paths served by the configured identity host (`api.identity`).
 *
 * The library never assumes a specific identity provider's route layout. These
 * default to the platform contract (`/auth/csrf`, `/auth/login`, ...) shared by
 * iam-identity-api and the reference BFF (atlas-api); a consumer app can point
 * them at whatever routes its own backend exposes. Paths are relative to
 * `api.identity` - the host (including any mount prefix) comes from there.
 *
 * Only the auth-facade endpoints are configurable. MFA/password routes are used
 * by identity-owner apps only (e.g. iam-web) and stay fixed.
 */
type IAuthEndpoints = {
    impersonationEnd?: string;
    /** CSRF bootstrap: `GET {identity}{csrf}` returns `{ csrfToken }` and sets the CSRF cookie. */
    csrf?: string;
    /** Mode-2 username/password login: `POST {identity}{login}` (identity-owner apps only). */
    login?: string;
    /** Silent session refresh via the HttpOnly session cookie: `POST {identity}{refresh}`. */
    refresh?: string;
    /** Server-side session clear (CSRF-protected): `POST {identity}{logout}`. */
    logout?: string;
    /** Cross-app handoff: `POST {identity}{exchange}` carrying the `at=` token in `Authorization`. */
    exchange?: string;
};
/** Default relative endpoint paths for the configured identity host. */
declare function getDefaultIAuthEndpoints(): IAuthEndpoints;
/**
 * Configuration required by @insight/ui's shared SSO stack
 * (`IAuthProvider`, session/api/csrf services, `IRequireAuth`,
 * `IAuthCallback`). Mirrors the Angular `IAuthConfig`.
 */
type IAuthConfig = {
    impersonation?: {
        source: 'iam-user' | 'bff';
        informationText?: string;
    };
    /**
     * API base URLs grouped by backend service. `identity` is REQUIRED and must
     * point at this app's OWN auth backend (typically a same-origin BFF that
     * proxies iam-identity and owns the session cookie, e.g. an atlas-api
     * instance) - never at the shared identity provider. All session calls
     * (csrf, refresh, logout) go through it. No default is baked in.
     */
    api: {
        identity: string;
        [key: string]: string;
    };
    /**
     * REQUIRED. Full URL of this app's sign-in page - the app redirects here
     * when unauthenticated. For BFF-mode apps this is the app's own login route
     * (e.g. `{identity}/auth/login`); for identity-owner apps (iam-web) it is
     * their signin page. No default is baked in.
     */
    signinUrl: string;
    /**
     * This app's own SSO callback route, e.g. `/auth/callback` (default).
     * `IRequireAuth`/the api client always redirect through this route (never
     * through the page the user was originally trying to visit) so the
     * `#at=<token>` handoff has a dedicated place to be consumed and stripped
     * before the user is sent on to their original destination.
     */
    callbackPath?: string;
    /**
     * Trusted origins for post-callback/return redirects. Absolute URLs matching
     * any origin here are allowed; all others fall back to '/'. Wildcards are
     * supported (e.g. `https://*.paramountenterprise.co.id`). Relative paths
     * (starting with `/`) are always allowed regardless of this list.
     */
    allowedReturnOrigins: string[];
    tokenLifespan: ITokenLifespan;
    /** CSRF token max age in seconds (backend cookie maxAge minus a safety buffer). */
    csrfTokenMaxAgeSeconds: number;
    /**
     * Optional relative endpoint paths served by the configured identity host
     * (`api.identity`). Defaults match the platform / reference-BFF contract -
     * override when this app's backend exposes different routes.
     */
    endpoints?: IAuthEndpoints;
    /**
     * This app's registered application API key (iam-user-api `application.api_key`).
     * Attached as an `Api-Key` header on every request. Empty/undefined disables it.
     */
    apiKey?: string;
    /**
     * This app's application id (iam-user-api `application.id`). Used as the
     * default `applicationId` when loading the effective menus, so each app only
     * sees its own application's navigation. Empty/undefined keeps the legacy
     * all-applications behaviour.
     */
    appId?: string;
    /**
     * How the API client handles IAM session rejection:
     * - `'dialog'`: show the library session-expired dialog (default).
     * - `'redirect'`: legacy behaviour — full-page redirect to the signin page.
     * When `onUnauthorized` is provided it takes precedence and disables both.
     */
    unauthorizedHandling?: 'dialog' | 'redirect';
    /**
     * Optional consumer-owned handler invoked when IAM rejects the session,
     * including invalid impersonation and unauthorized End Impersonation.
     * Overrides `unauthorizedHandling` — neither the dialog nor the redirect
     * runs when this is provided.
     */
    onUnauthorized?: (error: unknown) => void;
    /** Optional synchronous catalog lookup used only when the backend message is absent. */
    errorCatalogResolver?: IApiErrorCatalogResolver;
    /** Optional application-owned backend error display formatter. */
    errorDisplayFormatter?: IApiErrorDisplayFormatter;
};
/**
 * Overrides accepted by `resolveIAuthConfig()`. Every field is optional
 * and merged on top of `getDefaultIAuthConfig()` — including individual
 * `api.*`, `tokenLifespan.*` and `endpoints.*` entries, so a consumer app can
 * override just `api.identity` (e.g. for staging/production) without restating
 * the rest of the config.
 */
type IAuthConfigOverrides = Partial<Omit<IAuthConfig, 'api' | 'tokenLifespan'>> & {
    api?: Partial<IAuthConfig['api']>;
    tokenLifespan?: Partial<ITokenLifespan>;
};
/**
 * Default `IAuthConfig`. `api.identity` and `signinUrl` are left EMPTY
 * (no shared identity host is baked in) - a consumer app MUST supply its own
 * values via `resolveIAuthConfig({ ... })` and is validated fail-fast
 * when it forgets. All other fields default sensibly: `allowedReturnOrigins`
 * to this app's own origin, `endpoints` to the platform/BFF path contract, and
 * lifespan / csrf / api-key values from the library's shared auth defaults.
 */
declare function getDefaultIAuthConfig(): IAuthConfig;
/**
 * Merge overrides on top of defaults (deep for `api`, `tokenLifespan` and
 * `endpoints`) - the React analog of Angular's `provideIAuth(config)`
 * config resolution.
 */
declare function resolveIAuthConfig(overrides?: IAuthConfigOverrides): IAuthConfig;
/**
 * The configured identity host (`api.identity`) or a descriptive error. Used by
 * auth services before building a request URL so a missing per-app host fails
 * loudly instead of producing a relative/undefined URL.
 */
declare function requireIdentityHost(config: IAuthConfig): string;
/**
 * Relative path of an identity endpoint for the current config. Falls back to
 * `getDefaultIAuthEndpoints()` when the consumer did not override it.
 */
declare function getAuthEndpointPath(config: IAuthConfig, key: keyof IAuthEndpoints): string;
/**
 * Absolute URL of an identity endpoint: `{api.identity}{path}`. Throws a
 * descriptive error when the identity host is not configured.
 */
declare function getAuthEndpointUrl(config: IAuthConfig, key: keyof IAuthEndpoints): string;
/**
 * Validate a resolved auth config at bootstrap. Throws a descriptive error when
 * the mandatory per-app values (`api.identity`, `signinUrl`) are missing so a
 * misconfigured consumer fails fast instead of silently calling an undefined
 * host.
 */
declare function validateIAuthConfig(config: IAuthConfig): void;

declare class ICsrfService {
    private token;
    private tokenFetchedAt;
    private inFlight;
    private controller;
    private disposed;
    private readonly config;
    private readonly signal?;
    constructor(config: IAuthConfig, signal?: AbortSignal);
    getToken(): string | null;
    isTokenExpired(): boolean;
    /** Share the current token bootstrap and retain tokens only for this application. */
    ensureToken(): Promise<void>;
    clear(): void;
    dispose(): void;
}

/** Normalized error returned by the shared API client. */
type IApiError = INormalizedApiError;
/** Supported response representations for API calls. */
type IResponseType = 'json' | 'response' | 'blob' | 'arraybuffer' | 'text';
/** Query parameters accepted as a plain object or URLSearchParams. */
type IQueryParams = Record<string, string | number | boolean | undefined> | URLSearchParams;
/** Shared transport options accepted by every API method. */
type IApiOptions<R extends IResponseType = 'json'> = {
    apiUrl?: string;
    headers?: Record<string, string>;
    body?: unknown;
    params?: IQueryParams;
    skipBearer?: boolean;
    responseType?: R;
    signal?: AbortSignal;
    /** Total call deadline, including readiness and refresh. Defaults to 60000 ms. */
    timeoutMs?: number;
};
/** Low-level request options including the HTTP method. */
type IRequestOptions<R extends IResponseType = 'json'> = IApiOptions<R> & {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
};
/** Converts a failed fetch response into the normalized API error contract. */
declare function normalizeFetchError(res: Response, body: unknown): Promise<IApiError>;
/** Sends a credentialed request without session refresh orchestration. */
declare function rawRequest(baseUrl: string, path: string, csrf: ICsrfService | null, options: IRequestOptions<'response'> & {
    responseType: 'response';
}): Promise<Response>;
declare function rawRequest(baseUrl: string, path: string, csrf: ICsrfService | null, options: IRequestOptions<'blob'> & {
    responseType: 'blob';
}): Promise<Blob>;
declare function rawRequest(baseUrl: string, path: string, csrf: ICsrfService | null, options: IRequestOptions<'arraybuffer'> & {
    responseType: 'arraybuffer';
}): Promise<ArrayBuffer>;
declare function rawRequest(baseUrl: string, path: string, csrf: ICsrfService | null, options: IRequestOptions<'text'> & {
    responseType: 'text';
}): Promise<string>;
declare function rawRequest<T = unknown>(baseUrl: string, path: string, csrf: ICsrfService | null, options?: IRequestOptions & {
    responseType?: 'json';
}): Promise<T>;
/** Combines a base URL, path, and optional query parameters. */
declare function buildUrl(baseUrl: string, path: string, params?: IQueryParams): string;
/** Services and lifecycle hooks required to create an application API client. */
type IApiClientDeps = {
    config: IAuthConfig;
    csrf: ICsrfService;
    session: {
        getAccessToken(): string | null;
        isTokenExpired(): boolean;
        refreshToken(): Promise<string>;
        clearSession(): void;
        isLoggedOut?(): boolean;
        getRequestSignal?(): AbortSignal;
    };
    initialize?: () => Promise<unknown>;
    assertActive?: () => void;
    signal?: AbortSignal;
    onSessionExpired?: (error: IApiError) => void;
};
/** Overloaded signature for API methods without a request body. */
interface IApiRead {
    (path: string, options: IApiOptions<'response'> & {
        responseType: 'response';
    }): Promise<Response>;
    (path: string, options: IApiOptions<'blob'> & {
        responseType: 'blob';
    }): Promise<Blob>;
    (path: string, options: IApiOptions<'arraybuffer'> & {
        responseType: 'arraybuffer';
    }): Promise<ArrayBuffer>;
    (path: string, options: IApiOptions<'text'> & {
        responseType: 'text';
    }): Promise<string>;
    <T = unknown>(path: string, options?: IApiOptions & {
        responseType?: 'json';
    }): Promise<T>;
}
/** Overloaded signature for API methods with an optional request body. */
interface IApiWrite {
    (path: string, body: unknown, options: IApiOptions<'response'> & {
        responseType: 'response';
    }): Promise<Response>;
    (path: string, body: unknown, options: IApiOptions<'blob'> & {
        responseType: 'blob';
    }): Promise<Blob>;
    (path: string, body: unknown, options: IApiOptions<'arraybuffer'> & {
        responseType: 'arraybuffer';
    }): Promise<ArrayBuffer>;
    (path: string, body: unknown, options: IApiOptions<'text'> & {
        responseType: 'text';
    }): Promise<string>;
    <T = unknown>(path: string, body?: unknown, options?: IApiOptions & {
        responseType?: 'json';
    }): Promise<T>;
}
/** Authenticated application API methods sharing refresh and cancellation behavior. */
type IApiClient = {
    get: IApiRead;
    post: IApiWrite;
    put: IApiWrite;
    patch: IApiWrite;
    delete: IApiRead;
};
/** One application client for hooks and ordinary functions, with one refresh retry. */
declare function createApiClient(deps: IApiClientDeps): IApiClient;

/**
 * Known API error codes surfaced by the platform services (mirrors the
 * iam-user-api error catalog — see `iam-user-api/src/common/errors/user-errors.ts`).
 *
 * Consumers branch on these to tailor UX (e.g. showing the "Access Unavailable"
 * page when the current user has no application mapping).
 */
declare const USER_APPLICATION_MAPPING_NOT_FOUND: "USER_APPLICATION_MAPPING_NOT_FOUND";
/** Union of error codes the @insight/ui consumers may need to branch on. */
type IKnownErrorCode = typeof USER_APPLICATION_MAPPING_NOT_FOUND;

type ISanitizedReturnUrl = {
    returnUrl: string;
    isExternal: boolean;
};
/**
 * Validate and sanitize a `returnUrl` for post-login / post-callback redirect.
 * Ported from iam-web's `signin.ts::sanitizeReturnUrl()` — behavior is kept
 * identical so consumer apps and iam-web enforce the exact same open-redirect
 * protection:
 *
 * - Relative paths (starting with `/`) are always allowed.
 * - Protocol-relative URLs (`//`) are rejected — always fall back to `/`.
 * - Absolute URLs are checked against `allowedReturnOrigins` (wildcard
 *   supported, e.g. `https://*.paramountenterprise.co.id`).
 * - Anything else (invalid URL, untrusted origin, unknown scheme) falls back to `/`.
 *
 * `isExternal: true` means the caller must do a full `window.location.href`
 * navigation, not an in-app router navigation.
 */
declare function sanitizeReturnUrl(url: string | null | undefined, allowedReturnOrigins: string[]): ISanitizedReturnUrl;

/**
 * Build the full external URL to the app's configured sign-in page
 * (`config.signinUrl` - its own BFF login or iam-web signin) for a cross-domain
 * SSO redirect, routing the eventual handoff through THIS APP'S OWN callback
 * route (`config.callbackPath`, default `/auth/callback`) — never through the
 * page the user originally tried to visit.
 *
 * This is deliberate and fixes a real redirect loop: if the guard used
 * `window.location.href` (the current page) as the returnUrl directly,
 * the sign-in page's handoff would append `#at=<token>` to THAT SAME page. Since that
 * page still doesn't have a stored session yet at the moment it re-renders,
 * the guard would fire again, capture `window.location.href` again — which
 * NOW ALREADY CONTAINS the previous `#at=` fragment — and redirect back to
 * back to the sign-in page with an ever-growing `returnUrl`, eventually overflowing header
 * size limits (HTTP 431).
 *
 * Routing through a dedicated callback route breaks the loop: the callback
 * page (`IAuthCallback`) consumes and strips the token BEFORE navigating (via
 * the in-app router, not a full reload) to `targetPath` — so the guard only
 * ever sees a clean, token-free URL on its next check.
 */
declare function buildExternalSigninUrl(config: IAuthConfig, targetPath: string): string;

type IImpersonationActor = {
    sub: string;
};
type IEndImpersonationResult = {
    redirectTo?: string;
};
type IImpersonationStatus = {
    mode: 'NONE' | 'HAS_ACTIVE_GRANT' | 'IMPERSONATING';
    grantId?: string | null;
    actorName?: string | null;
    subjectName?: string | null;
    occupation?: string | null;
    endDate?: string | null;
    endAt?: string | null;
};
declare const IMPERSONATION_INFORMATION: string;
declare const IMPERSONATION_CONFIRMATION: string;
declare const COUNTDOWN_THRESHOLD_MS: number;
declare const MAX_TIMER_DELAY_MS = 2147483647;
/** Decodes display claims only; backend authorization remains authoritative. */
declare function readImpersonationClaims(token: string | null | undefined): Record<string, unknown>;
declare function readImpersonationActor(token: string | null | undefined): IImpersonationActor | null;
declare function impersonationContextKey(token: string | null | undefined): string;
declare function actorDisplayNameFromToken(token: string | null | undefined): string;
declare function normalizeImpersonationStatus(value: unknown, source: 'iam-user' | 'bff'): IImpersonationStatus;
declare function resolveGrantEnd(endAt?: string | null, endDate?: string | null): number | null;
declare function grantEndLabel(status: IImpersonationStatus | null): string;
declare function formatCountdown(remainingMs: number): string;
declare function resolveImpersonationRedirect(result: IEndImpersonationResult | null | undefined, identity: string, signinUrl: string): string;
declare function isImpersonationCsrfError(error: unknown): boolean;

/**
 * Unified login response. When MFA is required, only `mfa*` fields are set and
 * `accessToken` is absent. Once MFA is verified, `accessToken`/`expiresIn`/
 * `user` are populated and `mfaRequired` is false/absent.
 */
type ILoginResponse = {
    accessToken?: string;
    refreshToken?: string;
    expiresIn?: number;
    user?: IAuthUser;
    mfaRequired?: boolean;
    mfaStep?: 'CHALLENGE' | 'ENROLL';
    mfaSessionId?: string;
    qrCodeUri?: string;
    secret?: string;
    passwordExpired?: boolean;
    changePasswordToken?: string;
    requiresV2Challenge?: boolean;
};
type IMfaChallengeResponse = {
    accessToken: string;
    refreshToken?: string;
    expiresIn: number;
    user: IAuthUser;
};
type IRefreshResponse = {
    accessToken: string;
    refreshToken?: string;
    expiresIn: number;
};
/** User claims decoded from the access token / returned by the backend. */
type IAuthUser = {
    sub: string;
    email: string;
    name: string;
    roles: string[];
    userType: 'internal' | 'external';
};
type IForgotPasswordResponse = {
    message: string;
    token?: string;
    link?: string;
};
type IValidateResetTokenResponse = {
    valid: boolean;
    reason?: 'invalid' | 'expired' | 'used';
    email?: string;
};
type IResetPasswordResponse = {
    success: boolean;
    message: string;
    reason?: 'invalid' | 'expired' | 'used' | 'history';
};
/**
 * Auth facade against the configured identity host (`api.identity`) - typically
 * a Mode-2 proxy (Keycloak is never exposed to the frontend) or an app's own
 * BFF. Endpoint paths are relative and come from `config.endpoints` (defaults
 * match the platform/BFF contract). MFA/password methods are identity-owner
 * routes and stay fixed.
 * React analog of the Angular `IAuthService`.
 */
declare class IAuthService {
    private readonly config;
    private readonly csrf;
    private readonly signal?;
    constructor(config: IAuthConfig, csrf: ICsrfService, signal?: AbortSignal);
    private request;
    private get identityUrl();
    /**
     * Log in against the identity host. Failed-login lockout is enforced by the
     * server only: a locked account answers 423 with `retryAfter` (seconds) in
     * the body, which is passed through unchanged.
     */
    login(username: string, password: string, recaptchaToken?: string, isChallengeResponse?: boolean): Promise<ILoginResponse>;
    endImpersonation(signal?: AbortSignal): Promise<IEndImpersonationResult | null>;
    /** Silently refresh the access token via the HttpOnly session cookie. */
    refresh(options?: Pick<IApiOptions, 'signal' | 'timeoutMs'>): Promise<IRefreshResponse>;
    /** Clear the server-side session and expire the HttpOnly session cookie. */
    logout(refreshToken?: string): Promise<void>;
    /** Exchange a short-lived `at=` auth token for a full session (cross-app handoff). */
    exchangeAuthToken(authToken: string): Promise<ILoginResponse>;
    /** Verify the MFA TOTP code during a login challenge. */
    verifyMfaChallenge(mfaSessionId: string, totpCode: string): Promise<IMfaChallengeResponse>;
    /** Verify the TOTP code during first-time MFA enrollment (forced at login). */
    verifyMfaEnroll(mfaSessionId: string, totpCode: string): Promise<IMfaChallengeResponse>;
    /** Self-service MFA — check enrollment status (`GET /profile/mfa`). */
    selfServiceGetStatus(): Promise<{
        enrolled: boolean;
        createdAt?: string;
        lastUsedAt?: string;
    }>;
    /** Self-service MFA — initiate enrollment to get the QR & session id (`POST /profile/mfa/enroll`). */
    selfServiceEnrollInitiate(): Promise<{
        qrCodeUri: string;
        secret: string;
        enrollmentSessionId: string;
    }>;
    /** Self-service MFA — verify OTP and complete enrollment (`POST /profile/mfa/enroll/verify`). */
    selfServiceEnrollVerify(enrollmentSessionId: string, totpCode: string): Promise<void>;
    /** Self-service reset (un-enroll) MFA for the current user — requires password (`DELETE /profile/mfa`). */
    selfServiceResetMfa(userSub: string, password: string): Promise<void>;
    /**
     * Change password when it has expired (forced change flow). Uses a short-lived
     * `changePasswordToken` (10 min, scope `change_password_only`) as the Bearer
     * header. Backend returns a full accessToken on success so the user continues
     * seamlessly without re-login.
     */
    changePassword(changePasswordToken: string, newPassword: string, confirmPassword: string): Promise<{
        success: boolean;
        accessToken?: string;
        refreshToken?: string;
        expiresIn?: number;
    }>;
    /** Request a password-reset link via email or WhatsApp (`POST /auth/forgot-password`). */
    forgotPassword(identifier: string, mode: 'email' | 'whatsapp'): Promise<IForgotPasswordResponse>;
    /** Validate a reset token before showing the reset form (`GET /auth/reset-password/validate`). */
    validateResetToken(token: string): Promise<IValidateResetTokenResponse>;
    /** Submit a new password using the reset token (`POST /auth/reset-password`). */
    resetPassword(token: string, newPassword: string, confirmPassword: string): Promise<IResetPasswordResponse>;
}

/**
 * Extract the access token appended by the sign-in host after a successful
 * external SSO redirect. Reads the URL HASH FRAGMENT (`#at=<token>`) —
 * deliberately NOT a query parameter — so the token is never sent to the
 * server and never appears in access/gateway logs (fragments are browser-only).
 */
declare function extractAccessTokenFromHash(hash?: string): string | null;
/**
 * Reusable SSO callback route component for @insight/ui consumer apps — the
 * React analog of Angular's `IAuthCallback`. Register it at whatever route
 * path is used as the `returnUrl` when redirecting to the configured signinUrl:
 * ```tsx
 * { path: 'auth/callback', element: <IAuthCallback /> }
 * ```
 *
 * Flow:
 *  1. Extract the `at` token from the URL hash fragment.
 *  2. Store it via `session.setAccessToken` (in-memory only).
 *  3. Clear the fragment from the URL immediately (never leave the token
 *     sitting in browser history).
 *  4. Validate & redirect to the original in-app `returnUrl` (query param
 *     `returnUrl`, defaulting to `/`), using the same `sanitizeReturnUrl`
 *     rules as the sign-in page.
 */
declare function IAuthCallback(): ReactNode;

type ISessionExpiredReason = 'TOKEN_EXPIRED' | 'SESSION_REVOKED' | 'SESSION_REPLACED';
/** Supports normalized Problem Details errors and raw legacy HTTP error bodies. */
declare const extractProblemDetailsErrorCode: (error: unknown) => string | undefined;
/** Maps current backend and legacy error codes to the session-expired UI states. */
declare const toSessionExpiredReason: (errorCode: string | undefined) => ISessionExpiredReason | undefined;
/**
 * Classifies IAM session rejection (HTTP 401/498 or a recognized session code).
 * Transport, cancellation, timeout and server errors never indicate expiry.
 */
declare const isSessionExpiredError: (error: unknown) => boolean;
/**
 * In-memory overlay state for the session-expired UI.
 *
 * Besides the derived `reason`, the service also exposes the RAW backend error
 * code and Problem Details `detail` so consumer apps (e.g. iam-web) can resolve
 * a localized display message from their own error-catalog service without the
 * library ever calling the configuration API.
 *
 * This is a tiny observable store — subscribe + getVersion so `useSyncExternalStore`
 * re-renders consumers when the overlay state changes.
 */
declare class ISessionExpiredService {
    private visibleValue;
    private returnUrlValue;
    private reasonValue;
    private errorCodeValue;
    private detailValue;
    private messageValue;
    private apiErrorValue;
    private version;
    private listeners;
    subscribe: (listener: () => void) => (() => void);
    getVersion: () => number;
    private notify;
    get visible(): boolean;
    get returnUrl(): string;
    get reason(): ISessionExpiredReason | undefined;
    get errorCode(): string | null;
    get detail(): string | null;
    get message(): string | null;
    get apiError(): INormalizedApiError | null;
    show(returnUrl: string, reason?: ISessionExpiredReason, errorCode?: string | null, detail?: string | null, message?: string | null, apiError?: INormalizedApiError | null): void;
    dispose(): void;
    hide(): void;
}
declare const sessionExpiredService: ISessionExpiredService;

/**
 * Maps the backend current-user DTO to `@insight/ui`'s sidebar `IUser` shape
 * (`employeeCode` / `fullName` / `userImagePath`), falling back to `username`.
 * `userImagePath` is `''` when no photo exists — the sidebar renders it with
 * `IAvatar`, which falls back to a user icon when the image is empty/errors.
 */
declare function mapToSidebarUser(user: ICurrentUserDto): IUser;
/** Maps a backend effective-menu node onto the UI-facing `IMenu` (modern shape). */
declare function toIMenu(node: IMenuNodeDto): IMenu;
/** Maps an array of backend effective-menu nodes onto `IMenu[]`. */
declare function toIMenus(nodes: IMenuNodeDto[]): IMenu[];
/** Maps a backend favorite item onto the UI-facing `IMenu` (modern shape). */
declare function toIMenuFavorite(item: IFavoriteMenuItemDto): IMenu;
/**
 * Recursively collects the `menuCode` of every navigable leaf item across a
 * menu tree (deduplicated, order preserved). Structural group/module nodes are
 * excluded so a container code never counts as a grant - matching the flat
 * granted-code list the legacy menu token carried (`IHasMn` menu mode).
 */
declare function collectMenuCodes(menus: IMenu[]): string[];
/** Normalizes a route path for comparison (strips surrounding slashes). */
declare function normalizeRoutePath(route: string): string;
/**
 * Recursively collects the `route` of every navigable leaf item across a menu
 * tree (deduplicated, order preserved). The union of these routes is the set
 * of pages the current user is granted to open.
 */
declare function collectLeafRoutes(menus: IMenu[]): string[];
/** True when any granted leaf menu route equals `path` (slash-normalized). */
declare function hasAnyRoute(menus: IMenu[], path: string): boolean;
/**
 * Menu-mode permission check: returns true if the user's loaded menus contain
 * ANY of the given menu codes. An empty set of menus (not yet loaded) always
 * returns `false` — gated UI renders only once the store has data.
 */
declare function hasAnyMenuCode(menus: IMenu[], code: string | string[]): boolean;
/** First navigable leaf route in a menu tree — a sensible post-login default landing. */
declare function findFirstLeafRoute(menus: IMenu[]): string | null;
/** Finds a menu node's display name by id (recursive), or null. */
declare function findMenuNameById(menus: IMenu[], menuId: string | number): string | null;
/** Derives company access from the effective authorization entries. */
declare function collectAuthorizationScope(items: readonly IEffectiveAuthorizationDto[]): {
    companies: IEffectiveAuthorizationDto['companies'];
    companyCodes: string[];
    menuCompanies: Record<string, string[]>;
};

/**
 * Current-user navigation & favorites service — calls iam-user-api's
 * application-scoped `/me/applications/:applicationId/*` endpoints. These endpoints return
 * a `{ meta, data }` envelope; this service unwraps `.data` so callers keep
 * the app-wide body-as-data convention.
 *
 * Base URL: `{api.user}` from the resolved auth config (defaults to the
 * shared auth defaults). React analog of the Angular `IUserMenuService`.
 */
declare class IUserMenuService {
    private readonly config;
    private readonly api;
    constructor(config: IAuthConfig, api: IApiClient);
    private get baseUrl();
    private resolveApplicationId;
    private applicationPath;
    /** GET `{api.user}/me/applications/:applicationId/menus` - effective navigation tree. */
    getEffectiveMenus<T = IMenuNodeDto[]>(applicationId?: string): Promise<T>;
    /** GET `{api.user}/me/applications/:applicationId/menus/favorites` - effective favorites. */
    getFavorites<T = IFavoriteMenuItemDto[]>(applicationId?: string): Promise<T>;
    /**
     * GET `{api.user}/me/applications/:applicationId/authorizations` - the complete set of
     * effective authorizations (menu items + functions) for the current user,
     * already reduced to `allowed` entries by the backend.
     *
     * The backend REQUIRES `applicationId`, so it falls back to `config.appId`
     * and fails loudly when neither is configured (fail-closed: the caller's
     * permission list simply stays empty).
     */
    getAuthorizations<T = IEffectiveAuthorizationDto[]>(applicationId?: string): Promise<T>;
    /** PUT `{api.user}/me/menus/{menuId}/favorite` — pin an effective menu item (204 No Content). */
    addFavorite(menuId: string | number): Promise<void>;
    /** DELETE `{api.user}/me/menus/{menuId}/favorite` — unpin a menu item (204 No Content). */
    removeFavorite(menuId: string | number): Promise<void>;
    /**
     * PUT `{api.user}/me/menus/favorites` — atomically replace the complete
     * favorite collection after a drag-drop. `displayOrder` values form the
     * complete sequence 1..n. Returns 204 No Content.
     */
    reorderFavorites(menuIds: (string | number)[]): Promise<void>;
}

/**
 * Current-user profile service — calls iam-user-api's `GET {api.user}/users/user`
 * endpoint (`CurrentUserDto`). The sidebar-shaped mapping (`IUser`) lives in
 * `user.mapper.ts` (`mapToSidebarUser`).
 *
 * Base URL: `{api.user}` from the resolved auth config (defaults to the
 * shared auth defaults). React analog of the Angular `ICurrentUserService`.
 */
declare class ICurrentUserService {
    private readonly config;
    private readonly api;
    constructor(config: IAuthConfig, api: IApiClient);
    private get baseUrl();
    /** GET `{api.user}/users/user` — raw current-user DTO. Override `T` to use your own response type. */
    getCurrentUser<T = ICurrentUserDto>(): Promise<T>;
}

/**
 * In-memory store for the current user's sidebar data — user profile, effective
 * navigation menus, favorites — and permission checks (React analog of the
 * Angular `IUserMenuStore`).
 *
 * Everything lives in memory; NOTHING is persisted to Web Storage. On a cold
 * start (page load) consumers call `load()` to re-fetch user, menus, favorites
 * and effective authorizations; the store then re-emits so gated UI
 * (`usePermission` / `<IHasMn>`) re-renders reactively once data is available
 * (async-aware).
 *
 * Observable store: `subscribe` + `getVersion` for `useSyncExternalStore`.
 */
type IUserMenuLoadSource = 'user' | 'menus' | 'favorites' | 'authorizations';
type IUserMenuLoadErrors = Record<IUserMenuLoadSource, INormalizedApiError | null>;
declare class IUserMenuStore {
    private readonly currentUserService;
    private readonly menuService;
    private readonly session;
    private readonly config?;
    private currentUserValue;
    private rawCurrentUserValue;
    private menusValue;
    private favoritesValue;
    private rolesValue;
    private authorizationsValue;
    private authorizationsLoadingValue;
    private authorizationRequest;
    private initializingValue;
    private initializedValue;
    private loadErrorValue;
    private loadErrorsValue;
    /** Identity (`sub`) whose data is currently cached — invalidated on user switch. */
    private loadedUserSub;
    private loadedApplicationId;
    private version;
    private listeners;
    private generation;
    private disposed;
    constructor(currentUserService: ICurrentUserService, menuService: IUserMenuService, session: ISessionService, config?: IAuthConfig);
    subscribe: (listener: () => void) => (() => void);
    getVersion: () => number;
    private checkGeneration;
    dispose(): void;
    private notify;
    /** Sidebar-shaped current user (`IUser`) — `null` until loaded. */
    get currentUser(): IUser | null;
    /** Raw current-user DTO as returned by the backend — `null` until loaded. */
    get rawCurrentUser(): ICurrentUserDto | null;
    /** Effective navigation tree (`IMenu` modern shape). */
    get menus(): IMenu[];
    /** Favorite menus (`IMenu` modern shape). */
    get favorites(): IMenu[];
    /** Roles decoded from the access token (for `source: 'role'` permission checks). */
    get roles(): string[];
    /** Raw effective authorization entries returned by iam-user-api. */
    get authorizations(): readonly IEffectiveAuthorizationDto[];
    /** True while the authorization branch is being refreshed. */
    get authorizationsLoading(): boolean;
    /** Deduplicated item/function codes from effective authorizations. */
    get menuCodes(): readonly string[];
    /** Deduplicated companies from the effective authorization entries. */
    get companies(): ReadonlyArray<IEffectiveAuthorizationDto['companies'][number]>;
    /** Deduplicated company codes from the effective authorization entries. */
    get companyCodes(): readonly string[];
    /** Company codes grouped by menu code. */
    get menuCompanies(): Readonly<Record<string, readonly string[]>>;
    /** Immutable authorization snapshot used by permission predicates. */
    get authorizationSource(): IAuthorizationSource;
    /** True while the cold-start `load()` is in flight. */
    get initializing(): boolean;
    /** True after the most recent load has settled, including partial failures. */
    get initialized(): boolean;
    /** First error encountered during `load()`, if any (e.g. `menus: ...`). */
    get loadError(): string | null;
    /** Normalized per-branch errors from the last `load()` — mirrors the service API error contract. */
    get loadErrors(): IUserMenuLoadErrors;
    /**
     * Post-login default landing (when no return URL is present).
     * Order: (1) first navigable favorite route, (2) first navigable menu route.
     */
    get defaultRoute(): string | null;
    /** Finds a menu node's display name by id (recursive), or null. */
    findMenuName(menuId: string | number): string | null;
    /**
     * Cold-start: fetch user + menus + favorites + authorizations concurrently. A
     * failure in one branch does not block the others; `initializing` clears once
     * all settle. Resolves when the load settles, so callers can await it (e.g.
     * to navigate to `defaultRoute` after login).
     */
    load(applicationId?: string): Promise<void>;
    /**
     * Clears every cached user/menu/favorite value and error state, and forgets
     * the identity they belonged to. Call on logout / session clear so no stale
     * data survives into the next login.
     */
    reset(): void;
    private waitUntilSettled;
    /** Refresh roles from the current access token (call after login / token change). */
    syncRoles(): void;
    /** Checks whether the navigation tree contains any matching leaf menu. */
    hasNavigableMenu(code: string | string[]): boolean;
    /** Checks effective item/function authorization codes (ANY match). */
    hasMenuCode(code: string | string[]): boolean;
    /**
     * Route-membership check: can the user open `path`? True when any granted
     * leaf menu route equals it (slash-normalized).
     */
    hasRoute(path: string): boolean;
    /** Role-mode permission check against the in-memory roles. ANY match. */
    hasRole(code: string | string[]): boolean;
    /**
     * Pin (`isFavorite: true`) or unpin a menu item. Flips the star icon in the
     * `menus` tree immediately (optimistic), calls the backend, then re-fetches
     * favorites so the server remains the source of truth. The menu-star change
     * is reverted on error.
     */
    toggleFavorite(menuId: string | number, isFavorite: boolean): Promise<void>;
    /**
     * Persists the new favorite order after a drag-drop. Reorders the in-memory
     * `favorites` locally (optimistic) and calls the backend — no GET refetch
     * after the write. The local change is reverted on error.
     */
    reorderFavorites(menuIds: (string | number)[]): Promise<void>;
    /** Re-fetches the favorites from the backend (manual refresh). */
    reloadFavorites(): Promise<void>;
    /**
     * Loads the effective navigation tree into `menus` — for one application
     * (`applicationId`) or the configured application when omitted. Returns the
     * mapped `IMenu[]`.
     */
    loadMenus(applicationId?: string): Promise<IMenu[]>;
    /** Loads favorites into `favorites` — optionally for a single application. Returns the mapped `IMenu[]`. */
    loadFavorites(applicationId?: string): Promise<IMenu[]>;
    /** Loads effective item/function authorizations and their company scope. */
    loadAuthorizations(applicationId?: string): Promise<IEffectiveAuthorizationDto[]>;
    private applyAuthorizations;
    /** Returns a new menu tree with the matching node's `isFavorite` flipped (star icon). */
    private applyMenuFavorite;
    private applyFavoriteReorder;
    private loadUserInternal;
    private loadMenusInternal;
    private loadFavoritesInternal;
    private loadAuthorizationsInternal;
    private clearData;
    private clearAuthorizationData;
    private recordError;
}

/** User derived from Keycloak JWT claims. */
type ISessionUser = {
    sub: string;
    email: string;
    name: string;
    roles: string[];
    userType: 'internal' | 'external';
};
/**
 * Minimal inline JWT payload decode — deliberately NOT using a JWT library to
 * avoid forcing a new dependency onto every @insight/ui consumer. Returns
 * `null` on any decode failure.
 */
declare function decodeJwtPayload(token: string): Record<string, unknown> | null;
/** Decodes an `IAuthUser` from the token's Keycloak claims. */
declare function decodeUser(accessToken: string): IAuthUser;
/**
 * Session management for @insight/ui consumer apps (React analog of the
 * Angular `ISessionService`).
 *
 * Access token: stored IN MEMORY only (never Web Storage). Refresh token:
 * HttpOnly cookie managed by the app's own identity host/BFF; this service
 * never reads or stores it directly (an in-memory `refreshToken` is kept only
 * for server-side logout).
 *
 * This is a tiny observable store - `subscribe` + `getVersion` so
 * `useSyncExternalStore` re-renders consumers when the session state changes.
 */
declare class ISessionService {
    private readonly config;
    private readonly authService;
    private readonly csrf;
    private readonly sessionExpiredService;
    private userMenuStore;
    private accessToken;
    private _refreshToken;
    private expiresAt;
    private sessionStartedAt;
    private currentUser;
    private passwordExpired;
    private changePasswordTokenValue;
    private lastVerifiedAt;
    private initializingValue;
    private refreshInFlight;
    private restoreInFlight;
    private generation;
    private refreshController;
    private requestController;
    private loggedOut;
    private disposed;
    private version;
    private listeners;
    constructor(config: IAuthConfig, authService: IAuthService, csrf: ICsrfService, sessionExpiredService: ISessionExpiredService);
    /** Attach the user-menu store so logout() also drops its cached data. */
    setUserMenuStore(store: IUserMenuStore): void;
    subscribe: (listener: () => void) => (() => void);
    getVersion: () => number;
    private endingImpersonation;
    actor(): IImpersonationActor | null;
    isImpersonating(): boolean;
    endImpersonation(): Promise<IEndImpersonationResult>;
    isLoggedOut: () => boolean;
    getRequestSignal: () => AbortSignal;
    /** Metadata belongs to an application; access tokens remain in memory. */
    private storageKey;
    private invalidatePendingSession;
    private assertActive;
    dispose(): void;
    private notify;
    /**
     * True while the app is restoring/validating the session on load (starts
     * `true` on cold start so guards can allow navigation during the restore and
     * consumer apps can show a loading state). Cleared once the session is
     * established (`setAccessToken`/`setSession`) or `tryRestoreSession()` settles.
     */
    get initializing(): boolean;
    isAuth(): boolean;
    isTokenExpired(): boolean;
    /**
     * Whether the max SSO session duration has been exceeded (default 15h,
     * configured via `tokenLifespan.ssoSessionMaxSeconds`). After this, the
     * user must re-authenticate regardless of token state.
     */
    isSsoSessionExpired(): boolean;
    isPasswordExpired(): boolean;
    clearPasswordExpired(): void;
    setPasswordExpired(): void;
    setChangePasswordToken(token: string): void;
    getChangePasswordToken(): string | null;
    clearChangePasswordToken(): void;
    getAccessToken(): string | null;
    getRefreshToken(): string | null;
    getUser(): ISessionUser | null;
    /** Role-membership check against the decoded token roles (ANY match). */
    hasMn(mn: string | string[]): boolean;
    /**
     * Roles claimed by the current access token (Keycloak `realm_access.roles`).
     * Returns an empty array while no token is set. Used by role-mode permission
     * checks.
     */
    getRoles(): string[];
    /** True if the current access token claims ANY of the given roles. */
    hasRole(code: string | string[]): boolean;
    /**
     * Store the access token received from the SSO handoff (URL hash fragment)
     * or from a refresh response. `expiresIn` (seconds) defaults to the token's
     * own `exp` claim, then falls back to the configured `accessTokenSeconds`.
     */
    setAccessToken(accessToken: string, expiresIn?: number): void;
    /**
     * Full session establishment (login / MFA / exchange / refresh). Sets the
     * user, decodes password-expiry claims, stamps the last-verified time, and
     * marks an active session so `tryRestoreSession()` can distinguish a cold
     * start from a refresh-after-revocation.
     */
    setSession(accessToken: string, expiresIn: number, user: IAuthUser, refreshToken?: string): void;
    private writeSession;
    clearSession(): void;
    /**
     * Clears the client-side session AND invalidates the server-side session by
     * revoking the refresh token. Resolves after the server logout call finishes
     * (or fails — failures are swallowed so the user is never stuck on a logout
     * page).
     */
    logout(): Promise<void>;
    /**
     * Silently refresh the access token via the HttpOnly refresh cookie
     * (`POST {api.identity}/auth/refresh`, `credentials: 'include'`).
     * Single-flight: concurrent callers share the in-flight refresh.
     */
    refreshToken(): Promise<string>;
    /** True if the session was verified against the backend within `cooldownMs` (default 30s). */
    isRecentlyVerified(cooldownMs?: number): boolean;
    /**
     * Proactive session validation for guards. Refreshes the token to check
     * session validity WITHOUT resetting the SSO session timer. Skips the refresh
     * if the last check was within 30 seconds.
     */
    proactiveValidate(): Promise<string>;
    /**
     * Cold-start session restore from the HttpOnly cookie (called on app load).
     * Skips non-signin auth sub-pages (forgot/reset password, MFA, callback).
     * The signin page ALWAYS attempts the silent refresh. Shows the
     * session-expired overlay when refreshing after a previously-active session.
     * Returns the reason (if any) extracted from the error so the guard can
     * decide overlay vs. signin.
     */
    tryRestoreSession(): Promise<{
        reason?: ISessionExpiredReason;
    }>;
    private readExpiresInFromToken;
}

declare class IImpersonationStateService {
    private value;
    private key;
    private version;
    private requestVersion;
    private disposed;
    private pending;
    private controller;
    private listeners;
    private readonly unsubscribe;
    private readonly config;
    private readonly session;
    private readonly api;
    constructor(config: IAuthConfig, session: ISessionService, api: IApiClient);
    subscribe: (listener: () => void) => (() => void);
    getVersion: () => number;
    get status(): IImpersonationStatus | null;
    actor(): ReturnType<ISessionService['actor']>;
    isImpersonating(): boolean;
    clear(): void;
    loadStatus(): Promise<IImpersonationStatus>;
    dispose(): void;
}

/**
 * Everything the shared SSO stack exposes to consumer apps. Provided by
 * `IAuthProvider`.
 */
type IAuthContext = {
    config: IAuthConfig;
    session: ISessionService;
    auth: IAuthService;
    csrf: ICsrfService;
    api: IApiClient;
    sessionExpired: ISessionExpiredService;
    userMenuStore: IUserMenuStore;
    impersonation?: IImpersonationStateService;
};
declare const IAuthContext: React$1.Context<IAuthContext>;
declare function useIAuthContext(): IAuthContext;
/** Session service + re-render on session state change. */
declare function useISession(): ISessionService;
/** Consumer HTTP client (Authorization + CSRF + refresh-retry). */
declare function useIApi(): IApiClient;
declare function useIAuth(): IAuthService;
declare function useICsrf(): ICsrfService;
/** Session-expired overlay state + re-render on change. */
declare function useISessionExpired(): ISessionExpiredService;
/** User-menu store (user/menus/favorites) + re-render on change. */
declare function useIUserMenuStore(): IUserMenuStore;
declare function useIImpersonation(): IImpersonationStateService;

/** Application-scoped services and lifecycle exposed by the React auth runtime. */
type IRuntime = IAuthContext & {
    impersonation: IImpersonationStateService;
    /** Current runtime lifecycle state. */
    readonly status: 'idle' | 'initializing' | 'ready' | 'disposed';
    /** Whether initial session restoration has completed. */
    readonly ready: boolean;
    /** Restores the existing session once and resolves when initialization settles. */
    initialize(): Promise<void>;
    /** Cancels runtime work and releases subscriptions and stores. */
    dispose(): void;
};
/** Construct one application's auth stack without starting network activity. */
declare function createIRuntime(overrides: IAuthConfigOverrides): IRuntime;

type IAuthProviderProps = {
    children: ReactNode;
} & ({
    runtime: IRuntime;
    config?: never;
} | {
    config?: IAuthConfigOverrides;
    runtime?: never;
});
/** Provide an external application runtime or own a runtime for the legacy config setup. */
declare function IAuthProvider(props: IAuthProviderProps): React$1.JSX.Element;

/**
 * Cross-domain auth guard for @insight/ui consumer apps — the React analog of
 * Angular's `authGuard`. Wrap protected routes:
 *
 * ```tsx
 * <Route path="settings" element={<IRequireAuth><Settings /></IRequireAuth>} />
 * ```
 *
 * Performs a FULL PAGE redirect to the configured signinUrl when
 * unauthenticated, since the consumer app and its auth/BFF host are separate
 * applications/domains. The
 * redirect is routed through this app's OWN callback route (not the page the
 * user was trying to visit) — see `buildExternalSigninUrl()` for why that's
 * required to avoid a redirect loop.
 *
 * While the session is `initializing` (cold-start restore), a loading
 * placeholder is rendered instead of a redirect — this prevents a flash /
 * redirect loop during the restore.
 *
 * When the session-expired overlay is visible (session revoked/replaced by a
 * new login elsewhere), the guard does NOT redirect — the overlay's
 * "Login again" action owns the redirect to signin.
 */
declare function IRequireAuth({ children, loading, }: {
    children: ReactNode;
    /** Custom loading placeholder while the session is restoring. */
    loading?: ReactNode;
}): string | number | bigint | boolean | React$1.JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | React$1.ReactPortal | React$1.ReactElement<unknown, string | React$1.JSXElementConstructor<any>> | Iterable<ReactNode>>;

/** Remote-local aliases mapped to ANY menu codes or explicit boolean UI overrides. */
type IPermissionMap = Readonly<Record<string, boolean | string | readonly string[]>>;
type IPermissionMapConfig = IPermissionMap | (() => Promise<IPermissionMap>);
type IPermissionMapState = {
    status: 'loading' | 'error';
    mapping: null;
} | {
    status: 'ready';
    mapping: IPermissionMap;
};
/** Validate runtime JSON and take an immutable snapshot of its own entries. */
declare function validatePermissionMap(value: unknown): IPermissionMap;
/** Scope one runtime mapping to a remote subtree, never to the shared authorization store. */
declare function IMenuPermissionMappingProvider({ mapping, children, }: {
    mapping: IPermissionMapConfig;
    children: ReactNode;
}): ReactNode;

/** Source selector retained for the separate IRequireAccess API. */
type IPermissionSource = 'menuCode' | 'role';
/** Flexible permission check against the current authorization snapshot. */
type IPermissionPredicate = (source: IAuthorizationSource) => boolean;
/** Menu-code shorthand or a compound authorization predicate. */
type IPermissionInput = string | readonly string[] | IPermissionPredicate;
/** Evaluates permission input without exposing mutable store state. */
declare function evaluatePermission(value: IPermissionInput | null | undefined, source: IAuthorizationSource, mapping?: IPermissionMap): boolean;
/** Reactively checks a menu shorthand or compound authorization predicate. */
declare function usePermission(value: IPermissionInput | null | undefined): boolean;
/** Renders children only when the supplied permission input allows access. */
declare function IHasMn({ value, children, }: {
    value: IPermissionInput;
    children: ReactNode;
}): ReactNode;
/** Renders children only when the supplied permission input denies access. */
declare function INotHasMn({ value, children, }: {
    value: IPermissionInput;
    children: ReactNode;
}): ReactNode;

/** Legacy denial route constant retained for applications that register an explicit error page. */
declare const UNAUTHORIZED_ACCESS_PATH = "/unauthorized-access";
type IRequireAccessProps = {
    /** Single code or list of codes (ANY match) the user must hold. */
    value: string | string[];
    /** Source of the access check. Defaults to `menuCode` (effective authorization codes). */
    source?: IPermissionSource;
    /** @deprecated Access denial is rendered at the current URL; this value is ignored. */
    unauthorizedPath?: string;
    /** Custom loading placeholder while the session/authorizations are still loading. */
    loading?: ReactNode;
    children: ReactNode;
};
/**
 * React analog of the Angular `requireAccess` guard — wraps a route element and
 * renders access denial at the requested URL for a missing menu code or role:
 *
 * ```tsx
 * <Route
 *   path="settings"
 *   element={
 *     <IRequireAuth>
 *       <IRequireAccess value="admin-iam">
 *         <Settings />
 *       </IRequireAccess>
 *     </IRequireAuth>
 *   }
 * />
 * ```
 *
 * Compose INSIDE `IRequireAuth` — this wrapper only handles the
 * authenticated-but-not-allowed branch. `source: 'menuCode'` is async-aware: it
 * waits for (or triggers) the user-menu store load before judging, so a
 * cold-start deep link is never denied just because the authorizations have not been
 * fetched yet.
 */
declare function IRequireAccess({ value, source, loading, children, }: IRequireAccessProps): string | number | bigint | boolean | React$1.JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | React$1.ReactPortal | React$1.ReactElement<unknown, string | React$1.JSXElementConstructor<any>> | Iterable<ReactNode>>;

/** Resolves the menu code that protects the current path. */
type IRouteMenuCodeResolver = (path: string, store: IUserMenuStore) => string | null | undefined;
/** Inputs used to authorize a route against an explicit or resolved menu code. */
type IRequireRouteAccessProps = {
    /** Static menu code protecting the wrapped route. */
    menuCode?: string;
    /** Resolves a menu code when it depends on the current path. */
    resolveMenuCode?: IRouteMenuCodeResolver;
    /** Temporary behavior for routes that do not have a menu-code mapping. */
    missingMenuCode?: 'allow' | 'deny';
    /** @deprecated Access denial is rendered at the current URL; this value is ignored. */
    unauthorizedPath?: string;
    /** Custom loading placeholder while the session/authorizations are still loading. */
    loading?: ReactNode;
    children: ReactNode;
};
/**
 * Route-membership guard — the React analog of the Angular `requireRouteAccess`.
 * Renders access denial at the requested URL when its menu code is not granted:
 *
 * ```tsx
 * <Route
 *   path="nup"
 *   element={
 *     <IRequireAuth>
 *       <IRequireRouteAccess>
 *         <Nup />
 *       </IRequireRouteAccess>
 *     </IRequireAuth>
 *   }
 * />
 * ```
 *
 * Compose INSIDE `IRequireAuth` — this wrapper only handles the
 * authenticated-but-not-allowed branch. It is menu-data aware: it waits for (or
 * triggers) the user-menu store load before judging, so a cold-start deep link
 * is never denied just because the authorizations have not been fetched yet.
 */
declare function IRequireRouteAccess({ menuCode, resolveMenuCode, missingMenuCode, loading, children, }: IRequireRouteAccessProps): string | number | bigint | boolean | React$1.JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | React$1.ReactPortal | React$1.ReactElement<unknown, string | React$1.JSXElementConstructor<any>> | Iterable<ReactNode>>;

declare function IHImpersonationBanner(): React$1.JSX.Element;

/** Keeps denied route content inside the current shell and URL. */
declare function IHasMnRoute({ value, children, }: {
    value: IPermissionInput;
    children: ReactNode;
}): ReactElement;
/** Wraps an eager element or lazy route loader with reactive menu authorization. */
declare function hasMn(value: IPermissionInput, element: ReactNode): ReactElement;
declare function hasMn(value: IPermissionInput, loader: ILoadComponent): ILoadComponent;

/** Binds session-expiry state to a non-dismissible Insight dialog and SSO handoff. */
declare function ISessionExpiredDialog(): React$1.JSX.Element;

/**
 * Session-storage wrapper for non-sensitive UI state (returnUrl, nonce/state).
 * Tokens are NEVER stored here — the access token lives in-memory
 * (ISessionService) and the refresh token lives in an HttpOnly cookie set by
 * iam-identity-api.
 */
declare class IStorageService {
    private readonly storageKey;
    get(key: string): string;
    set(key: string, value: string): void;
    delete(key: string): void;
    clear(): void;
    /** Save the return URL for post-login/post-password-change redirect (keyed `ru`). */
    setReturnUrl(url: string): void;
    /** Retrieve and clear the saved return URL. Returns `'/'` when none is saved. */
    getReturnUrl(): string;
}
declare const storageService: IStorageService;

/** Hosted state access never creates another owner in the remote. */
declare function useIHState<T>(namespace: string, key: string, fallback: T): {
    value: T;
    set: (value: T) => void;
    update: (updater: (value: T) => T) => void;
    reset: () => void;
    error: IHStateError;
};
/** Optional access lets ordinary components retain standalone behavior. */
declare function useIHSelection(): {
    controller: IHSelectionApi;
    value: IHSelectionSnapshot;
};

/** BFF/session and IAM service URLs, separate from application business APIs. */
interface IPlatformApi {
    /** This application's session backend/BFF; IAM itself uses its identity service. No default host. */
    identity: string;
    /** IAM user, menu and authorization service URL. Required for every consumer. */
    user: string;
    /** IAM configuration/error-catalog service URL. Required for every consumer. */
    configuration: string;
    /** Additional platform service URLs, such as application, apim or notification. */
    [service: string]: string;
}
/** Shared consumer configuration. Optional feature fields only affect code that reads them. */
interface IEnvironment {
    /** Deployment stage, for example local, development, staging or production. No default. */
    releaseStage: string;
    /** Required BFF/session and IAM endpoints. These are passed to the auth runtime. */
    platformApi: IPlatformApi;
    /** Primary API base URL. Required by API consumers; omit when no business API is used. Does not activate features. */
    apiUrl?: string;
    /** Optional named service endpoints on other hosts. Consumers own service paths and defaults; supplying a URL does not activate a feature. */
    api?: {
        [service: string]: string;
    };
    /** This application's sign-in page or BFF login URL. No default. */
    signinUrl: string;
    /** Registered application key used by the existing platform and business transports. No default. */
    apiKey: string;
    /** Registered application identifier used by application-scoped services. No default. */
    appId: string;
    /** Host or standalone shell profile destination. Omit to keep the sidebar's existing fallback. */
    personalProfileUrl?: string;
    /** Auth redirect allowlist override. Omit to allow the current origin; does not modify another runtime. */
    allowedReturnOrigins?: string[];
    /** Auth timing overrides in seconds. Omitted values use library defaults (3600, 7200, 54000). */
    tokenLifespan?: {
        /** Access-token fallback lifetime. Default: 3600 seconds. */
        accessTokenSeconds?: number;
        /** Refresh-token fallback lifetime. Default: 7200 seconds. */
        refreshTokenSeconds?: number;
        /** Maximum SSO session lifetime. Default: 54000 seconds. */
        ssoSessionMaxSeconds?: number;
    };
    /** CSRF cache lifetime override in seconds. Omit for the library default of 7170. */
    csrfTokenMaxAgeSeconds?: number;
    /** Standalone router basename; omitted uses '/'. Supplying it does not change a host's mount path. */
    basePath?: string;
    /** Docs SSO content base URL/path; omitted uses the current origin. Does not register documentation routes. */
    docsContentBase?: string;
    /** Venus preview storage isolation flag; omitted is false. Supplying it does not enable mock mode. */
    preview?: boolean;
    /** Atlas notification controller settings; omitted leaves notifications unconfigured. Supplying them does not start a controller. */
    notification?: {
        /** Destination opened by notification navigation. Required when the controller is enabled. */
        centralNotificationUrl: string;
        /** Polling interval used by the notification controller, in milliseconds. */
        refreshIntervalMs: number;
        /** Notification snackbar duration, in milliseconds. */
        snackbarDurationMs: number;
    };
    /** IAM password-policy fallback flag; omitted uses true (strict policy). Supplying it does not enable IAM flows. */
    securityMode?: boolean;
    /** IAM MFA challenge timeout override. Omit for the existing 300-second fallback. */
    mfaChallengeSessionTimeoutSeconds?: number;
    /** IAM reCAPTCHA site keys; IAM requires both keys. Omitted means unconfigured in other consumers; keys do not activate the feature. */
    recaptcha?: {
        /** Site key read by IAM's reCAPTCHA v3 flow. */
        v3SiteKey: string;
        /** Site key read by IAM's reCAPTCHA v2 fallback flow. */
        v2SiteKey: string;
    };
    /** IAM opt-in feature settings; omitted keeps the test header disabled. Supplying them does not activate features in other consumers. */
    features?: {
        /** Enables IAM's existing application-key test header only. Omit/false leaves it disabled. */
        enableApiKeyHeader: boolean;
    };
    /** IAM manual test credential, used only with features.enableApiKeyHeader. No default. */
    applicationApiKeyForTesting?: string;
    /** Finance business storage namespace. Required by Finance; does not create storage automatically. */
    storageNamespace?: string;
    /** Finance legacy uploaded-asset base URL, separate from API endpoints. No default. */
    legacyAssetBaseUrl?: string;
    /** Existing business audit username mapping. Empty/omitted keeps the owning feature unavailable. */
    auditUsernameSource?: string;
    /** Venus FMS username mapping. Empty/omitted keeps the owning feature unavailable. */
    fmsUsernameSource?: string;
    /** BOQ/Venus secondary credential realm. Empty/omitted keeps realm-dependent operations unavailable. */
    realmId?: string;
    /** BOQ mapping from IAM company IDs to business company codes; omitted leaves mappings unavailable. Supplying it does not grant access. */
    companyCodeByIamId?: Readonly<Record<string, string>>;
}

/** Map public environment fields to auth overrides without replacing defaults with undefined. */
declare function getIEnvironmentAuthConfig(environment: IEnvironment): IAuthConfigOverrides;
/** Require an explicit named API endpoint; never fall back to a platform endpoint. */
declare function requireIEnvironmentApi(environment: IEnvironment, service: string): string;
/** Require the primary API URL; never use a platform endpoint as a fallback. */
declare function requireIEnvironmentApiUrl(environment: IEnvironment): string;

export { COUNTDOWN_THRESHOLD_MS, DEFAULT_ERROR_FACTORIES, DEFAULT_PERSONAL_PROFILE_URL, HostShell, IActionPlaceholder, type IActionPlaceholderProps, IAlert, type IAlertData, type IApiClient, type IApiClientDeps, type IApiError, type IApiErrorCatalogResolver, type IApiErrorDisplayFormatter, type IApiOptions, type IApiRead, type IApiWrite, IAuthCallback, type IAuthConfig, type IAuthConfigOverrides, IAuthContext, type IAuthEndpoints, IAuthProvider, type IAuthProviderProps, IAuthService, type IAuthUser, type IAuthorizationSource, IAvatar, type IAvatarProps, type IAvatarShape, type IAvatarSize, IBanner, type IBannerProps, type IBannerVariant, type IBreadcrumbItem, IButton, type IButtonProps, type IButtonSize, type IButtonType, type IButtonVariant, ICard, ICardBody, ICardFooter, ICardImage, type ICardProps, type ICodeHighlighter, ICodeViewer, type ICodeViewerFileLoaded, type ICodeViewerProps, IConfirm, type IConfirmData, ICsrfService, type ICurrentUserDto, ICurrentUserService, IDatepicker, type IDatepickerPanelPosition, type IDatepickerProps, IDialog, type IDialogAction, type IDialogActionCancel, type IDialogActionConfirm, type IDialogActionCustom, type IDialogActionOK, type IDialogActionObject, type IDialogActionSave, type IDialogActionType, type IDialogActionTypes, IDialogClose, type IDialogCloseProps, type IDialogConfig, IDialogContainer, type IDialogContainerProps, type IDialogInstance, IDialogOutlet, type IDialogProps, IDialogProvider, type IDialogProviderProps, IDialogRef, type IEffectiveAuthorizationDto, type IEffectiveAuthorizationType, IEmptyState, type IEmptyStateConfig, type IEmptyStateDensity, type IEmptyStateKind, type IEmptyStateProps, type IEndImpersonationResult, type IEnvironment, type IErrorContext, IErrorPage, type IErrorPageAction, type IErrorPageKind, type IErrorPageMode, type IErrorPageProps, type IErrors, IFCDatepicker, type IFCDatepickerProps, IFCInput, type IFCInputProps, IFCSelect, IFCSelectCompany, type IFCSelectCompanyProps, type IFCSelectHandle, type IFCSelectProps, IFCTextArea, type IFCTextAreaProps, type IFavoriteMenuItemDto, type IFavoriteOrderItemDto, type IForgotPasswordResponse, type IFormControlErrorMessage, IGrid, IGridColumn, IGridColumnGroup, type IGridColumnGroupProps, type IGridColumnLike, type IGridColumnProps, type IGridColumnWidth, IGridCustomColumn, type IGridCustomColumnProps, IGridDataSource, type IGridDataSourceConfig, IGridExpandableRow, type IGridExpandableRowProps, type IGridExpandableRowRenderCtx, type IGridFilter, type IGridHandle, type IGridHeaderItem, type IGridPaginatorInput, type IGridProps, type IGridSelectionChange, type IGridSelectionMode, type IGridServerPage, type IGridServerSideConfig, type IGridSetSelectedOptions, type IGridSortAccessor, IHContent, IHContentLayout, IHImpersonationBanner, IHMenu, type IHProjectValidation, IHSelection, type IHSelectionApi, type IHSelectionSnapshot, type IHSelectionStatus, IHSidebar, type IHSidebarProps, type IHStateAdapter, type IHStateApi, type IHStateError, type IHStateNamespaceOptions, IHStateOwner, type IHStateStorage, IHasMn, IHasMnRoute, IHighlightSearch, type IHighlightSearchPart, type IHighlightSearchProps, type IHostApi, IHostApiProvider, type IHostRouteMetadata, IHostUiProvider, type IHostUiState, IIcon, type IIconInput, type IIconName, type IIconProps, type IIconSize, type IImageCropRect, IImageCropper, type IImageCropperExportOptions, type IImageCropperHandle, type IImageCropperProps, type IImageCropperResult, type IImpersonationActor, IImpersonationStateService, type IImpersonationStatus, IInput, IInputAddon, type IInputAddonButton, type IInputAddonIcon, type IInputAddonKind, type IInputAddonLink, type IInputAddonLoading, type IInputAddonProps, type IInputAddonText, type IInputAddonType, type IInputAddons, type IInputMask, type IInputMaskType, type IInputProps, type IKnownErrorCode, type ILoadComponent, ILoadError, type ILoadErrorDensity, type ILoadErrorProps, ILoading, type ILoadingMode, type ILoadingProps, ILoadingRegion, type ILoadingRegionProps, type ILoginResponse, IMPERSONATION_CONFIRMATION, IMPERSONATION_INFORMATION, type IMenu, type IMenuApplication, type IMenuApplicationDto, type IMenuCompany, type IMenuCompanyDto, type IMenuFavoriteReorderEvent, type IMenuFavoriteToggleEvent, type IMenuNodeDto, type IMenuOpenIn, type IMenuOpenInDto, IMenuPermissionMappingProvider, type IMfaChallengeResponse, type INormalizedApiError, INotHasMn, INotification, type INotificationAction, INotificationBell, type INotificationBellProps, INotificationDrawer, type INotificationDrawerProps, type INotificationEntry, INotificationItem, type INotificationItemProps, type INotificationProps, INotificationSnackbar, type INotificationSnackbarMessage, type INotificationSnackbarOptions, type INotificationSnackbarProps, type INotificationState, IPaginator, type IPaginatorProps, type IPaginatorState, type IPermissionInput, type IPermissionMap, type IPermissionMapConfig, type IPermissionMapState, type IPermissionPredicate, type IPermissionSource, IPill, type IPillProps, type IPillSize, type IPillVariant, type IPlatformApi, type IQueryParams, type IRefreshResponse, type IRequestOptions, IRequireAccess, type IRequireAccessProps, IRequireAuth, IRequireRouteAccess, type IRequireRouteAccessProps, type IResetPasswordResponse, type IResponseType, type IRoute, type IRouteComponent, type IRouteMenuCodeResolver, IRouter, type IRouterProps, type IRoutes, type IRuntime, type ISanitizedReturnUrl, ISection, ISectionBody, ISectionFilter, ISectionFooter, ISectionHeader, ISectionSubHeader, ISectionTab, type ISectionTabBadge, type ISectionTabProps, ISectionTabs, type ISectionTabsHeight, type ISectionTabsProps, ISelect, type ISelectChange, ISelectCompany, type ISelectCompanyProps, type ISelectEmptyState, type ISelectHandle, type ISelectPanelPosition, type ISelectProps, ISessionExpiredDialog, type ISessionExpiredReason, ISessionExpiredService, ISessionService, type ISessionUser, ISnackbar, type ISnackbarApi, type ISnackbarChanges, type ISnackbarDefaults, type ISnackbarDismissReason, type ISnackbarOptions, type ISnackbarPosition, type ISnackbarProps, ISnackbarProvider, ISnackbarRef, type ISortConfig, type ISortDirection, type ISortState, IStorageService, type ISurfaceLayout, ITextArea, type ITextAreaProps, IToggle, type IToggleProps, type IToggleSize, type ITokenLifespan, type IUISize, type IUIVariant, type IUser, type IUserMenuEnvelopeDto, type IUserMenuLoadErrors, type IUserMenuLoadSource, IUserMenuService, IUserMenuStore, type IValidateResetTokenResponse, I_EMPTY_STATE_PRESETS, I_ERROR_PAGE_ACTIONS, I_ERROR_PAGE_PRESETS, I_ERROR_PAGE_SUPPORT_EMAIL, I_ICON_NAMES, I_ICON_SIZES, MAX_TIMER_DELAY_MS, type ResolveControlErrorMessageArgs, type RouterLinkInput, type SnackbarRuntimeOptions, UNAUTHORIZED_ACCESS_PATH, USER_APPLICATION_MAPPING_NOT_FOUND, type UseInputMaskOptions, actorDisplayNameFromToken, asMinMaxLengthError, buildExternalSigninUrl, buildFavoritePathMap, buildUrl, collectAuthorizationScope, collectLeafRoutes, collectMenuChain, collectMenuCodes, createApiClient, createIRuntime, decodeJwtPayload, decodeUser, evaluatePermission, extractAccessTokenFromHash, extractProblemDetailsErrorCode, findBreadcrumbMenuChain, findFirstLeafRoute, findMenuNameById, formatApiFieldErrors, formatCountdown, getAuthEndpointPath, getAuthEndpointUrl, getDefaultIAuthConfig, getDefaultIAuthEndpoints, getIEnvironmentAuthConfig, getMenuChildren, getMenuKey, getMenuLabel, getMenuRoute, grantEndLabel, hasAnyMenuCode, hasAnyRoute, hasMenuChildren, hasMn, hasNumber, highlightSearchParts, impersonationContextKey, interpolate, isControlRequired, isGroupNode, isHttpRoute, isImpersonationCsrfError, isLeafItem, isModuleMenu, isNewTabMenu, isRecord, isReloadMenu, isSessionExpiredError, isSpaMenu, mapToSidebarUser, normalizeApiError, normalizeFetchError, normalizeImpersonationStatus, normalizeMenuTree, normalizeRoutePath, notificationDate, rawRequest, readImpersonationActor, readImpersonationClaims, readNumber, requireIEnvironmentApi, requireIEnvironmentApiUrl, requireIdentityHost, resolveApiErrorDisplayMessage, resolveControlErrorMessage, resolveGrantEnd, resolveIAuthConfig, resolveImpersonationRedirect, sanitizeReturnUrl, sessionExpiredService, storageService, toIMenu, toIMenuFavorite, toIMenus, toSessionExpiredReason, truncateNotificationText, useHostApi, useHostApiOptional, useHostUi, useIAlert, useIApi, useIAuth, useIAuthContext, useIConfirm, useICsrf, useIDialog, useIDialogData, useIDialogRef, useIHSelection, useIHState, useIImpersonation, useISession, useISessionExpired, useISnackbar, useIUserMenuStore, useInputMask, useOptionalIConfirm, usePermission, useRemoteHostApi, validateIAuthConfig, validatePermissionMap };
