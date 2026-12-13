// Stark Liquid · ReceiptAnchor
//
// Once an hour the Stark Liquid server publishes one Merkle root covering every sealed-trade
// receipt and proof link created in that hour. Roots are write-once: nobody, including the
// owner, can change a batch after it is anchored. Anyone can read a root back and check that
// a receipt is included, using the Merkle path the site gives out.

#[starknet::interface]
pub trait IReceiptAnchor<TContractState> {
    /// Publish the root for one batch (UTC hour as YYYYMMDDHH). Owner only, once per batch.
    fn anchor(ref self: TContractState, batch: u32, root: felt252, count: u32);
    /// (root, number of receipts, block timestamp). Root is 0 if the batch was never anchored.
    fn get_anchor(self: @TContractState, batch: u32) -> (felt252, u32, u64);
    fn last_batch(self: @TContractState) -> u32;
    fn total_receipts(self: @TContractState) -> u64;
    fn owner(self: @TContractState) -> starknet::ContractAddress;
}

#[starknet::contract]
pub mod ReceiptAnchor {
    use starknet::storage::{
        Map, StorageMapReadAccess, StorageMapWriteAccess, StoragePointerReadAccess,
        StoragePointerWriteAccess,
    };
    use starknet::{ContractAddress, get_block_timestamp, get_caller_address};

    #[storage]
    struct Storage {
        owner: ContractAddress,
        roots: Map<u32, felt252>,
        counts: Map<u32, u32>,
        times: Map<u32, u64>,
        last: u32,
        total: u64,
    }

    #[event]
    #[derive(Drop, starknet::Event)]
    pub enum Event {
        Anchored: Anchored,
    }

    #[derive(Drop, starknet::Event)]
    pub struct Anchored {
        #[key]
        pub batch: u32,
        pub root: felt252,
        pub count: u32,
    }

    #[constructor]
    fn constructor(ref self: ContractState, owner: ContractAddress) {
        self.owner.write(owner);
    }

    #[abi(embed_v0)]
    impl ReceiptAnchorImpl of super::IReceiptAnchor<ContractState> {
        fn anchor(ref self: ContractState, batch: u32, root: felt252, count: u32) {
            assert(get_caller_address() == self.owner.read(), 'not owner');
            assert(root != 0, 'empty root');
            assert(count > 0, 'empty batch');
            assert(self.roots.read(batch) == 0, 'batch already anchored');
            self.roots.write(batch, root);
            self.counts.write(batch, count);
            self.times.write(batch, get_block_timestamp());
            if batch > self.last.read() {
                self.last.write(batch);
            }
            self.total.write(self.total.read() + count.into());
            self.emit(Anchored { batch, root, count });
        }

        fn get_anchor(self: @ContractState, batch: u32) -> (felt252, u32, u64) {
            (self.roots.read(batch), self.counts.read(batch), self.times.read(batch))
        }

        fn last_batch(self: @ContractState) -> u32 {
            self.last.read()
        }

        fn total_receipts(self: @ContractState) -> u64 {
            self.total.read()
        }

        fn owner(self: @ContractState) -> ContractAddress {
            self.owner.read()
        }
    }
}
