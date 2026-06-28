import React, { Children, cloneElement, forwardRef, isValidElement, useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import "./CardSwap.css";

// Declare interfaces for types
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  customClass?: string;
  children?: React.ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(({ customClass, ...rest }, ref) => (
  <div ref={ref} {...rest} className={`card ${customClass ?? ""} ${rest.className ?? ""}`.trim()} />
));
Card.displayName = "Card";

interface Slot {
  x: number;
  y: number;
  z: number;
  zIndex: number;
}

const makeSlot = (i: number, distX: number, distY: number, total: number): Slot => ({
  x: i * distX,
  y: -i * distY,
  z: -i * distX * 1.5,
  zIndex: total - i
});

const placeNow = (el: HTMLDivElement | null, slot: Slot, skew: number) => {
  if (!el) return;
  gsap.set(el, {
    x: slot.x,
    y: slot.y,
    z: slot.z,
    xPercent: -50,
    yPercent: -50,
    skewY: skew,
    transformOrigin: "center center",
    zIndex: slot.zIndex,
    force3D: true
  });
};

export interface CardSwapProps {
  width?: number | string;
  height?: number | string;
  cardDistance?: number;
  verticalDistance?: number;
  delay?: number;
  pauseOnHover?: boolean;
  onCardClick?: (index: number) => void;
  onActiveIndexChange?: (index: number) => void;
  skewAmount?: number;
  easing?: "elastic" | "smooth";
  activeIndex?: number;
  children: React.ReactNode;
}

const CardSwap: React.FC<CardSwapProps> = ({
  width = 500,
  height = 400,
  cardDistance = 60,
  verticalDistance = 70,
  delay = 5000,
  pauseOnHover = false,
  onCardClick,
  onActiveIndexChange,
  skewAmount = 6,
  easing = "elastic",
  activeIndex,
  children
}) => {
  const config = useMemo(() => {
    return easing === "elastic"
      ? {
          ease: "elastic.out(0.6,0.9)",
          durDrop: 2,
          durMove: 2,
          durReturn: 2,
          promoteOverlap: 0.9,
          returnDelay: 0.05
        }
      : {
          ease: "power1.inOut",
          durDrop: 0.8,
          durMove: 0.8,
          durReturn: 0.8,
          promoteOverlap: 0.45,
          returnDelay: 0.2
        };
  }, [easing]);

  const childArr = useMemo(() => Children.toArray(children), [children]);
  
  // Create refs array of appropriate length
  const refs = useMemo(
    () => childArr.map(() => React.createRef<HTMLDivElement>()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [childArr.length]
  );

  const order = useRef<number[]>(Array.from({ length: childArr.length }, (_, i) => i));

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const intervalRef = useRef<any>(null);
  const container = useRef<HTMLDivElement>(null);

  // Sync with activeIndex when it changes externally (e.g. via parent state/tabs)
  useEffect(() => {
    if (activeIndex === undefined || activeIndex < 0 || activeIndex >= childArr.length) return;
    
    const currentFront = order.current[0];
    if (currentFront === activeIndex) return;

    const k = order.current.indexOf(activeIndex);
    if (k === -1) return;

    // Rotate the order array so that the selected activeIndex card is at the front (index 0)
    const nextOrder = [...order.current.slice(k), ...order.current.slice(0, k)];
    
    // Create synchronization timeline to move elements to their new slots
    const tl = gsap.timeline();
    tlRef.current = tl;
    const total = refs.length;

    nextOrder.forEach((idx, i) => {
      const el = refs[idx].current;
      if (!el) return;
      const slot = makeSlot(i, cardDistance, verticalDistance, total);
      
      const oldPos = order.current.indexOf(idx);
      if (oldPos < k) {
        // This card was in front and is now moving to the back -> animate flying out and returning
        tl.to(el, {
          y: "+=300",
          x: "+=100",
          duration: 0.5,
          ease: "power1.in"
        }, 0);
        
        tl.call(() => {
          gsap.set(el, { zIndex: slot.zIndex });
        }, undefined, 0.5);

        tl.to(el, {
          x: slot.x,
          y: slot.y,
          z: slot.z,
          duration: 0.5,
          ease: "power1.out"
        }, 0.5);
      } else {
        // Just shift forward
        tl.to(el, {
          x: slot.x,
          y: slot.y,
          z: slot.z,
          duration: 0.8,
          ease: config.ease
        }, 0);
        
        // Update z-index halfway through the animation
        tl.set(el, { zIndex: slot.zIndex }, 0.4);
      }
    });

    order.current = nextOrder;
  }, [activeIndex, cardDistance, verticalDistance, refs, config.ease, childArr.length]);

  // Main animation effect (handles initialization and auto-cycling)
  useEffect(() => {
    const total = refs.length;
    
    // Initialize elements positioning in 3D stack
    refs.forEach((r, i) => {
      if (r.current) {
        placeNow(r.current, makeSlot(i, cardDistance, verticalDistance, total), skewAmount);
      }
    });

    const swap = () => {
      if (order.current.length < 2) return;

      const [front, ...rest] = order.current;
      const elFront = refs[front].current;
      if (!elFront) return;

      const tl = gsap.timeline();
      tlRef.current = tl;

      // 1. Front card flies down out of view
      tl.to(elFront, {
        y: "+=500",
        duration: config.durDrop,
        ease: config.ease
      });

      // 2. Promote rest of the cards in the stack forward
      tl.addLabel("promote", `-=${config.durDrop * config.promoteOverlap}`);
      rest.forEach((idx, i) => {
        const el = refs[idx].current;
        if (!el) return;
        const slot = makeSlot(i, cardDistance, verticalDistance, total);
        
        tl.set(el, { zIndex: slot.zIndex }, "promote");
        tl.to(
          el,
          {
            x: slot.x,
            y: slot.y,
            z: slot.z,
            duration: config.durMove,
            ease: config.ease
          },
          `promote+=${i * 0.15}`
        );
      });

      // 3. Return the old front card to the back of the stack
      const backSlot = makeSlot(total - 1, cardDistance, verticalDistance, total);
      tl.addLabel("return", `promote+=${config.durMove * config.returnDelay}`);
      
      tl.call(
        () => {
          gsap.set(elFront, { zIndex: backSlot.zIndex });
        },
        undefined,
        "return"
      );

      tl.to(
        elFront,
        {
          x: backSlot.x,
          y: backSlot.y,
          z: backSlot.z,
          duration: config.durReturn,
          ease: config.ease
        },
        "return"
      );

      // 4. Update the order reference and notify parent component
      tl.call(() => {
        order.current = [...rest, front];
        // Notify active change to update parent state, so other components sync
        onActiveIndexChange?.(rest[0]);
      });
    };

    // Initialize auto-cycle timer
    intervalRef.current = window.setInterval(swap, delay);

    // Pause on Hover support
    if (pauseOnHover && container.current) {
      const node = container.current;
      const pause = () => {
        tlRef.current?.pause();
        clearInterval(intervalRef.current);
      };
      const resume = () => {
        tlRef.current?.play();
        intervalRef.current = window.setInterval(swap, delay);
      };

      node.addEventListener("mouseenter", pause);
      node.addEventListener("mouseleave", resume);

      return () => {
        node.removeEventListener("mouseenter", pause);
        node.removeEventListener("mouseleave", resume);
        clearInterval(intervalRef.current);
        tlRef.current?.kill();
      };
    }

    return () => {
      clearInterval(intervalRef.current);
      tlRef.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardDistance, verticalDistance, delay, pauseOnHover, skewAmount, config]);

  const rendered = childArr.map((child, i) => {
    if (isValidElement(child)) {
      const element = child as React.ReactElement<any>;
      return cloneElement(element, {
        key: i,
        ref: refs[i],
        style: element.props.style,
        onClick: (e: React.MouseEvent) => {
          element.props.onClick?.(e);
          onCardClick?.(i);
        }
      });
    }
    return child;
  });

  return (
    <div 
      ref={container} 
      className="card-swap-container"
    >
      {rendered}
    </div>
  );
};

export default CardSwap;
