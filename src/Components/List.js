import React from 'react';
import PropTypes from 'prop-types';
const styles = {
    list: {
        margin: 0,
        padding: 0,
        listStyle: 'none',
        background: '#ffffff',
        borderRadius: '6px',
        overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(16,24,40,0.06)',
    },
    item: {
        padding: '4px 8px',
        borderBottom: '1px solid #f2f4f7',
        display: 'flex',
        alignItems: 'center',
        color: '#111827',
        fontSize: '14px',
        lineHeight: '1.4',
    },
    lastItem: {
        borderBottom: 'none',
    },
    empty: {
        padding: '14px',
        color: '#6b7280',
        textAlign: 'center',
        background: 'transparent',
    },
};

/* Inject CSS rules that will apply when the component is used without a custom className (className === '').
     This keeps behavior non-invasive when a consumer passes their own className. */
(function injectListStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('mytzadik-list-styles')) return;

    const css = `
        ul[class=""], ol[class=""] {
            margin: 0;
            padding: 0;
            list-style: none;
            background: ${styles.list.background};
            border-radius: 6px;
            overflow: hidden;
            box-shadow: ${styles.list.boxShadow};
        }
        ul[class=""] li, ol[class=""] li {
            padding: ${styles.item.padding};
            
            display: ${styles.item.display};
            align-items: ${styles.item.alignItems};
            color: ${styles.item.color};
            font-size: ${styles.item.fontSize};
            line-height: ${styles.item.lineHeight};
        }
        ul[class=""] li:last-child, ol[class=""] li:last-child {
            border-bottom: ${styles.lastItem.borderBottom || 'none'};
        }
        div[class=""] {
            padding: ${styles.empty.padding};
            color: ${styles.empty.color};
            text-align: ${styles.empty.textAlign};
            background: ${styles.empty.background};
        }
    `;

    const styleEl = document.createElement('style');
    styleEl.id = 'mytzadik-list-styles';
    styleEl.type = 'text/css';
    styleEl.appendChild(document.createTextNode(css));
    document.head.appendChild(styleEl);
})();

export { styles };

const List = ({ items = [], ordered = false, renderItem, className = '', emptyMessage = null }) => {
    const Tag = ordered ? 'ol' : 'ul';

    if (!items || items.length === 0) {
        return emptyMessage ? <div className={className}>{emptyMessage}</div> : null;
    }

    return (
        <Tag className={className}>
            {items.map((item, index) => (
                <li key={(item && item.id) || index}>
                    {typeof renderItem === 'function' ? renderItem(item, index) : item}
                </li>
            ))}
        </Tag>
    );
};

List.propTypes = {
    items: PropTypes.array,
    ordered: PropTypes.bool,
    renderItem: PropTypes.func,
    className: PropTypes.string,
    emptyMessage: PropTypes.node,
};

export default List;

