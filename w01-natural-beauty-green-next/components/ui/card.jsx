import * as React from 'react';
import {cn} from '@/lib/utils';
const Card=React.forwardRef(function Card({className,...props},ref){return <div ref={ref} className={cn('rounded-lg border bg-card text-card-foreground',className)} {...props}/>;});
const CardHeader=React.forwardRef(function CardHeader({className,...props},ref){return <div ref={ref} className={cn('flex flex-col space-y-2 p-6',className)} {...props}/>;});
const CardTitle=React.forwardRef(function CardTitle({className,...props},ref){return <h3 ref={ref} className={cn('font-display text-2xl tracking-tight',className)} {...props}/>;});
const CardContent=React.forwardRef(function CardContent({className,...props},ref){return <div ref={ref} className={cn('p-6 pt-0',className)} {...props}/>;});
export {Card,CardHeader,CardTitle,CardContent};
